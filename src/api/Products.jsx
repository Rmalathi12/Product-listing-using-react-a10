import api from "../pages/axios/lib/axios.config";

export const fetchProducts = async () => {
    try {
      //   Axios
      const res = await api.get("/products");
      setData(res.data);
      if (res.status > 200) {
        throw new Error("Failed to fetch data..try again!");
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  //   Post
  export const handleCreateProduct = async () => {
    try {
      const res = await axios.post(URL, { productTitle: "Airpod", price: 120 });
    } catch (error) {}
  };