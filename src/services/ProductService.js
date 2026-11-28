import ProductRepository from "../repositories/ProductRepository.js";
import { PRODUCT_STATUS } from "../constants/index.js";

class ProductService {

    constructor() {
        this.repository = new ProductRepository();
    }

    async getAllProducts() {
        return await this.repository.getAll();
    }

    async getProductById(id) {
        return await this.repository.getById(id);
    }

    async createProduct(productData) {
        if (productData.stock === 0) {
            productData.status = PRODUCT_STATUS.OUT_OF_STOCK;
        } else {
            productData.status = PRODUCT_STATUS.AVAILABLE;
        }

        return await this.repository.create(productData);
    }

    async updateProduct(id, productData) {
        if (productData.stock !== undefined) {
            productData.status =
                productData.stock === 0
                    ? PRODUCT_STATUS.OUT_OF_STOCK
                    : PRODUCT_STATUS.AVAILABLE;
        }

        return await this.repository.update(id, productData);
    }

    async deleteProduct(id) {
        return await this.repository.delete(id);
    }
}

export default ProductService;