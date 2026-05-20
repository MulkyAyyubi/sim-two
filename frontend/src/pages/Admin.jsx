import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: null,
  });

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setForm({
        ...form,
        image: files[0],
      });
    } else {
      setForm({
        ...form,
        [name]: value,
      });
    }
  };

  const addProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("image", form.image);

    await axios.post("http://localhost:5000/products", formData);

    fetchProducts();

    setForm({
      name: "",
      description: "",
      price: "",
      image: null,
    });
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5000/products/${id}`);
    fetchProducts();
  };

  const editProduct = (product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      image: null,
    });
  };

  const updateProduct = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);

    if (form.image) {
      formData.append("image", form.image);
    }

    try {
      await axios.put(`http://localhost:5000/products/${editingId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setEditingId(null);

      setForm({
        name: "",
        description: "",
        price: "",
        image: null,
      });

      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">Admin Dashboard</h1>

        <form
          onSubmit={editingId ? updateProduct : addProduct}
          className="bg-white p-6 rounded-2xl shadow-md mb-10"
        >
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={form.name}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />

            <input
              type="file"
              name="image"
              placeholder="Choose File"
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />
          </div>

          <button className="mt-5 bg-black text-white px-6 py-3 rounded-lg">
            {editingId ? "Update Product" : "Add Product"}
          </button>
        </form>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white p-5 rounded-2xl shadow-md"
            >

              <img
                src={`http://localhost:5000/uploads/${product.image}`}
                alt={product.name}
                className="w-full h-52 object-cover rounded-xl mb-4"
              />

              <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>

              <p className="text-gray-600 mb-3">{product.description}</p>

              <p className="font-bold mb-5">Rp {product.price}</p>

              <div className="flex space-x-3">
                <button
                  onClick={() => editProduct(product)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(product.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Admin;
