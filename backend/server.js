const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const multer = require('multer')
const path = require('path')

dotenv.config()

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  }
})

const upload = multer({ storage })

const db = require('./db')

const app = express()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static('uploads'))

app.get('/', (req, res) => {
  res.send('API Running')
})

app.get('/products', (req, res) => {
  const sql = 'SELECT * FROM products'

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    res.json(result)
  })
})

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`)
})

app.post(
  '/products',
  upload.single('image'),
  (req, res) => {
    const { name, description, price } = req.body

    const image = req.file
      ? req.file.filename
      : ''

    const sql =
      'INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)'

    db.query(
      sql,
      [name, description, price, image],
      (err, result) => {
        if (err) {
          return res.status(500).json(err)
        }

        res.json({
          message: 'Product added',
        })
      }
    )
  }
)

app.delete('/products/:id', (req, res) => {
  const sql = 'DELETE FROM products WHERE id = ?'

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json(err)
    }

    res.json({
      message: 'Product deleted',
    })
  })
})

app.put(
  '/products/:id',
  upload.single('image'),
  (req, res) => {
    const { name, description, price } = req.body

    const image = req.file
      ? req.file.filename
      : null

    let sql
    let values

    if (image) {
      sql =
        'UPDATE products SET name=?, description=?, price=?, image=? WHERE id=?'

      values = [
        name,
        description,
        price,
        image,
        req.params.id,
      ]
    } else {
      sql =
        'UPDATE products SET name=?, description=?, price=? WHERE id=?'

      values = [
        name,
        description,
        price,
        req.params.id,
      ]
    }

    db.query(sql, values, (err, result) => {
      if (err) {
        return res.status(500).json(err)
      }

      res.json({
        message: 'Product updated',
      })
    })
  }
)