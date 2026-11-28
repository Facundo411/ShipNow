import ProductService from "../services/ProductService.js";

const productService = new ProductService();

class ProductController {

    async getAll(req, res) {
        try {
            const products = await productService.getAllProducts();

            return res.status(200).json({
                status: "success",
                payload: products
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Error al obtener los productos"
            });
        }
    }

    async getById(req, res) {
        try {
            const { id } = req.params;

            const product = await productService.getProductById(id);

            if (!product) {
                return res.status(404).json({
                    status: "error",
                    message: "Producto no encontrado"
                });
            }

            return res.status(200).json({
                status: "success",
                payload: product
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Error al obtener el producto"
            });
        }
    }

    async create(req, res) {
        try {
            const product = await productService.createProduct(req.body);

            return res.status(201).json({
                status: "success",
                payload: product
            });
        } catch (error) {
            return res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;

            const product = await productService.updateProduct(
                id,
                req.body
            );

            if (!product) {
                return res.status(404).json({
                    status: "error",
                    message: "Producto no encontrado"
                });
            }

            return res.status(200).json({
                status: "success",
                payload: product
            });
        } catch (error) {
            return res.status(400).json({
                status: "error",
                message: error.message
            });
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params;

            const product = await productService.deleteProduct(id);

            if (!product) {
                return res.status(404).json({
                    status: "error",
                    message: "Producto no encontrado"
                });
            }

            return res.status(200).json({
                status: "success",
                message: "Producto eliminado correctamente"
            });
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Error al eliminar el producto"
            });
        }
    }
}

export default new ProductController();