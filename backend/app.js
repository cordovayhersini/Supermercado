const multer = require("multer");

const express = require("express");
const cors = require("cors");
const pool = require("./config/db"); // 👈 conexión a PostgreSQL

const app = express();


const sharp = require("sharp");
const fs = require("fs");

//multer

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {

    const nombreArchivo =
      Date.now() + "_" + file.originalname;

    cb(null, nombreArchivo);
  }

});

const upload = multer({ storage });

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// 🔹 Rutas básicas
app.get("/", (req, res) => {
  res.send("Backend funcionando");
});

app.get("/hola", (req, res) => {
  res.send("HOLA FUNCIONA");
});

// 🔥 Ruta de prueba de base de datos
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (error) {
    console.error("Error DB:", error);
    res.status(500).json({ error: error.message });
  }
});

// PRODUCTOS

//INSERTAR
app.post("/productos", upload.single("imagen"), async (req, res) => {
const {
  nombre,
  descripcion,
  precio,
  stock,
  categoria_id,
  codigo_barras,
  id_distribuidor
} = req.body;
let imagen = null;

if (req.file) {

  const nombreImagen =
    Date.now() + ".webp";

  await sharp(req.file.path)

    .resize(600)

    .webp({ quality: 65 })

    .toFile(`uploads/${nombreImagen}`);

  // eliminar imagen original pesada
  fs.unlinkSync(req.file.path);

  imagen = `/uploads/${nombreImagen}`;
}
  try {
    const result = await pool.query(
      `INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id, codigo_barras, id_distribuidor, imagen)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING *`,
      [
  nombre,
  descripcion,
  precio,
  stock,
  categoria_id,
  codigo_barras,
  id_distribuidor,
  imagen
]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

//MOSTRAR
app.get("/productos", async (req, res) => {
  try {
    const result = await pool.query(`


SELECT
    p.id,
    p.nombre,
    p.descripcion,
    p.precio,
    p.stock,
    p.codigo_barras,
    p.imagen,
    p.id_distribuidor,
    p.categoria_id,

    d.nombre AS distribuidor,

    c.nombre AS categoria

FROM productos p

LEFT JOIN distribuidores d
    ON p.id_distribuidor = d.id

LEFT JOIN categorias c
    ON p.categoria_id = c.id

WHERE p.estado = true

ORDER BY p.nombre ASC;

`);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//ACTUALIZAR
app.put(
  "/productos/:id",
  upload.single("imagen"),
  async (req, res) => {

    const { id } = req.params;

    const {
  nombre,
  descripcion,
  precio,
  stock,
  codigo_barras,
  id_distribuidor,
  id_categoria
} = req.body;

    try {

      // Obtener imagen actual
      const productoActual =
        await pool.query(
          `
          SELECT imagen
          FROM productos
          WHERE id = $1
          `,
          [id]
        );

      let imagenFinal =
        productoActual.rows[0].imagen;

      // Si llega nueva imagen
      if (req.file) {

        const nombreImagen =
          Date.now() + ".webp";

        await sharp(req.file.path)

          .resize(600)

          .webp({
            quality: 65
          })

          .toFile(
            `uploads/${nombreImagen}`
          );

        fs.unlinkSync(req.file.path);

        imagenFinal =
          `/uploads/${nombreImagen}`;
      }

   const result =
  await pool.query(
    `
    UPDATE productos

    SET
      nombre = $1,
      descripcion = $2,
      precio = $3,
      stock = $4,
      codigo_barras = $5,
      id_distribuidor = $6,
      categoria_id = $7,
      imagen = $8

    WHERE id = $9

    RETURNING *
    `,
    [
      nombre,
      descripcion,
      precio,
      stock,
      codigo_barras,
      id_distribuidor || null,
      id_categoria,
      imagenFinal,
      id
    ]
  );

      res.json(
        result.rows[0]
      );

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: error.message
      });

    }

  }
);

//borrar 

app.delete("/productos/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      `UPDATE productos SET estado = false WHERE id = $1`,
      [id]
    );

    res.json({ mensaje: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//escaneo de productos


app.get("/productos/codigo/:codigo", async (req, res) => {

  try {

    const { codigo } = req.params;

    const resultado = await pool.query(

      `
      SELECT *
      FROM productos
      WHERE codigo_barras = $1
      `,

      [codigo]

    );

    if (resultado.rows.length === 0) {

      return res.status(404).json({
        mensaje: "Producto no encontrado"
      });

    }

    res.json(resultado.rows[0]);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: "Error servidor"
    });

  }

});
//BUSCAR PRODUCTO 
app.get("/productos/busqueda", async (req, res) => {

  try {

    const {
      busqueda,
      categoria,
      distribuidora
    } = req.query;

    let consulta = `
    
     SELECT
    p.*,

    d.nombre AS distribuidor,

    c.nombre AS categoria

FROM productos p

LEFT JOIN distribuidores d
    ON p.id_distribuidor = d.id

LEFT JOIN categorias c
    ON p.categoria_id = c.id

WHERE p.estado = true
    `;

    let valores = [];

    let contador = 1;

    // BUSCAR POR NOMBRE O CÓDIGO
    if (busqueda && busqueda.trim() !== "") {

      consulta += `
      
        AND (
          LOWER(p.nombre)
          LIKE LOWER($${contador})

          OR

          CAST(p.codigo_barras AS TEXT)
          LIKE $${contador}
        )
      `;

      valores.push(`%${busqueda}%`);

      contador++;

    }

    // FILTRO CATEGORÍA
    if (categoria && categoria !== "") {

      consulta += `
        AND p.categoria_id = $${contador}
      `;

      valores.push(categoria);

      contador++;

    }

    // FILTRO DISTRIBUIDORA
    if (
      distribuidora &&
      distribuidora !== ""
    ) {

      consulta += `
        AND p.id_distribuidor = $${contador}
      `;

      valores.push(distribuidora);

      contador++;

    }

    consulta += `
      ORDER BY p.nombre ASC
      LIMIT 20
    `;

    const resultado = await pool.query(
      consulta,
      valores
    );

    res.json(resultado.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});




// DISTRIBUIDORES
app.get("/distribuidores", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM distribuidores WHERE estado = true"
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }

});

app.get("/distribuidores", async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT *
      FROM distribuidores
      WHERE estado = true
      ORDER BY id DESC
    `);

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});

app.post("/distribuidores", async (req, res) => {

  try {

    const {
      nombre,
      telefono,
      correo,
      direccion
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO distribuidores
      (
        nombre,
        telefono,
        correo,
        direccion
      )
      VALUES
      (
        $1,
        $2,
        $3,
        $4
      )
      RETURNING *
      `,
      [
        nombre,
        telefono,
        correo,
        direccion
      ]
    );

    res.json(result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});

app.put("/distribuidores/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const {
      nombre,
      telefono,
      correo,
      direccion
    } = req.body;

    const result = await pool.query(
      `
      UPDATE distribuidores

      SET
        nombre = $1,
        telefono = $2,
        correo = $3,
        direccion = $4

      WHERE id = $5

      RETURNING *
      `,
      [
        nombre,
        telefono,
        correo,
        direccion,
        id
      ]
    );

    res.json(result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});

// ELIMINAR DISTRIBUIDORA
app.delete(
  "/distribuidores/:id",
  async (req, res) => {

    try {

      const { id } = req.params;

      await pool.query(
        `
        UPDATE distribuidores

        SET estado = false

        WHERE id = $1
        `,
        [id]
      );

      res.json({
        mensaje:
          "Distribuidora eliminada"
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: error.message
      });

    }

  }
);


//VENTAS 



app.post("/ventas", async (req, res) => {

  const {
    usuario_id,
    cliente_id,
    carrito,
    total
  } = req.body;

  try {

    // 1. CREAR VENTA
    const ventaResult = await pool.query(
      `
      INSERT INTO ventas (
        usuario_id,
        cliente_id,
        total,
        fecha
      )
      VALUES ($1, $2, $3, NOW())
      RETURNING *
      `,
      [
        usuario_id,
        cliente_id,
        total
      ]
    );

    const venta = ventaResult.rows[0];

    // 2. DETALLE VENTA
    for (const item of carrito) {


      await pool.query(
        `
        INSERT INTO detalle_venta(
          venta_id,
          producto_id,
          cantidad,
          precio,
          subtotal
        )
        VALUES ($1,$2,$3,$4,$5)
        `,
        [
          venta.id,
          item.id,
          item.cantidad,
          item.precio,
          item.precio * item.cantidad
        ]
      );

      // 3. DESCONTAR STOCK
      await pool.query(
        `
        UPDATE productos
        SET stock = stock - $1
        WHERE id = $2
        `,
        [
          item.cantidad,
          item.id
        ]
      );

    }

    res.json({
      mensaje: "Venta registrada correctamente",
      venta
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message
    });
  }

});

//historialventas
// HISTORIAL DE VENTAS
app.get("/ventas", async (req, res) => {

  try {

    const result = await pool.query(`
    
      SELECT
        v.id,
        v.fecha,
        v.total,
		c.nit_ci,
        c.nombres,
        c.apellidos

      FROM ventas v

      LEFT JOIN clientes c
      ON v.cliente_id = c.id
 ORDER BY v.id DESC
    `);

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


// Servidor
app.listen(4000, () => {
  console.log("Servidor en puerto 4000");
});


// CATEGORIAS
app.get("/categorias", async (req, res) => {

  try {

    const result = await pool.query(
      `
      SELECT *
      FROM categorias where estado = 'true'
      
      `
    );

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


app.post("/categorias", async (req, res) => {

  try {

    const { nombre } = req.body;

    const result = await pool.query(
      `
      INSERT INTO categorias(nombre)
      VALUES($1)
      RETURNING *
      `,
      [nombre]
    );

    res.json(result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


app.put("/categorias/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const { nombre } = req.body;

    const result = await pool.query(
      `
      UPDATE categorias

      SET nombre = $1

      WHERE id = $2

      RETURNING *
      `,
      [nombre, id]
    );

    res.json(result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


app.delete("/categorias/:id", async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      `
      UPDATE categorias
      SET estado = false
      WHERE id = $1
      `,
      [id]
    );

    res.json({
      mensaje: "Categoría eliminada"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


//CLIENTES
// =========================
// CLIENTES
// =========================

// OBTENER CLIENTES
app.get("/clientes", async (req, res) => {

  try {

    const result = await pool.query(
      `
      SELECT *
      FROM clientes
      ORDER BY id DESC
      `
    );

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});

// BUSCAR CLIENTE POR NIT/CI
// BUSCAR CLIENTES
app.get(
  "/clientes/busqueda/:texto",
  async (req, res) => {

    try {

      const { texto } = req.params;

      const result = await pool.query(
        `
        SELECT *

        FROM clientes

        WHERE

          LOWER(nombres)
          LIKE LOWER($1)

          OR

          LOWER(apellidos)
          LIKE LOWER($1)

          OR

          CAST(nit_ci AS TEXT)
          LIKE $1

        LIMIT 10
        `,
        [`%${texto}%`]
      );

      res.json(result.rows);

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: error.message
      });

    }

  }
);

// INSERTAR CLIENTE
app.post("/clientes", async (req, res) => {

  try {

    const {
      tipo_cliente,
      nombres,
      apellidos,
      nit_ci,
      celular,
      correo,
      direccion
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO clientes(
        tipo_cliente,
        nombres,
        apellidos,
        nit_ci,
        celular,
        correo,
        direccion
      )
      VALUES($1,$2,$3,$4,$5,$6,$7)

      RETURNING *
      `,
      [
        tipo_cliente,
        nombres,
        apellidos,
        nit_ci,
        celular,
        correo,
        direccion
      ]
    );

    res.json(result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});

// ACTUALIZAR CLIENTE
app.put("/clientes/:id", async (req, res) => {

  try {

    const { id } = req.params;

    const {
      tipo_cliente,
      nombres,
      apellidos,
      nit_ci,
      celular,
      correo,
      direccion
    } = req.body;

    const result = await pool.query(
      `
      UPDATE clientes

      SET
        tipo_cliente = $1,
        nombres = $2,
        apellidos = $3,
        nit_ci = $4,
        celular = $5,
        correo = $6,
        direccion = $7

      WHERE id = $8

      RETURNING *
      `,
      [
        tipo_cliente,
        nombres,
        apellidos,
        nit_ci,
        celular,
        correo,
        direccion,
        id
      ]
    );

    res.json(result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});

// ELIMINAR CLIENTE
app.delete("/clientes/:id", async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      `
      DELETE FROM clientes
      WHERE id = $1
      `,
      [id]
    );

    res.json({
      mensaje: "Cliente eliminado"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


//CONFIGURACION STOCK

app.get("/configuracion-stock", async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT
        cs.id,
        cs.id_producto,
        p.nombre AS producto,
        cs.stock_minimo,
        cs.stock_ideal

      FROM configuracion_stock cs

      INNER JOIN productos p
        ON cs.id_producto = p.id

      WHERE p.estado = true

      ORDER BY p.nombre
    `);

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


app.get(
  "/configuracion-stock/producto/:idProducto",
  async (req, res) => {

    try {

      const { idProducto } = req.params;

      const result = await pool.query(
        `
        SELECT *
        FROM configuracion_stock
        WHERE id_producto = $1
        `,
        [idProducto]
      );

      res.json(result.rows[0] || null);

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: error.message
      });

    }

  }
);

app.post("/configuracion-stock", async (req, res) => {

  try {

    const {
      id_producto,
      stock_minimo,
      stock_ideal
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO configuracion_stock
      (
        id_producto,
        stock_minimo,
        stock_ideal
      )
      VALUES
      (
        $1,
        $2,
        $3
      )
      RETURNING *
      `,
      [
        id_producto,
        stock_minimo,
        stock_ideal
      ]
    );

    res.json(result.rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


app.put(
  "/configuracion-stock/:id",
  async (req, res) => {

    try {

      const { id } = req.params;

      const {
        stock_minimo,
        stock_ideal
      } = req.body;

      const result = await pool.query(
        `
        UPDATE configuracion_stock

        SET
          stock_minimo = $1,
          stock_ideal = $2

        WHERE id = $3

        RETURNING *
        `,
        [
          stock_minimo,
          stock_ideal,
          id
        ]
      );

      res.json(result.rows[0]);

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: error.message
      });

    }

  }
);

app.delete(
  "/configuracion-stock/:id",
  async (req, res) => {

    try {

      const { id } = req.params;

      await pool.query(
        `
        DELETE FROM configuracion_stock
        WHERE id = $1
        `,
        [id]
      );

      res.json({
        mensaje:
          "Configuración eliminada"
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        error: error.message
      });

    }

  }
);