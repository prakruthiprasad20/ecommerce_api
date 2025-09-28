import { Product } from '../Models/Product.js';


// add product
export const addProduct =  async (req , res ) => {
    try {
        let product = await Product.create(req.body);
        res.json({message: "Product added successfully", product, success:true });
    } catch (error) {
        res.json(error.message);

    }
    }; // then make router in routes folder and import here and use it in server.js


    // get all products
export const getAllProducts = async (req, res) => {
        try {
            let products = await Product.find();
            if(!products) return res.json({message: "No products found", success:false});

            res.json({ message: "Products fetched successfully", products, success:true });


        } catch (error) {
            res.json(error.message);    

        }
    }


    // get product by id
export const getProductById = async (req, res) => {
        const id = req.params.id;

         try {
            let product = await Product.findById(id);
            if(!product) return res.json({message: "No product found", success:false});

            res.json({ message: "Specific Product Fetched SUCCESSFULLY", product, success:true });


        } catch (error) {
            res.json(error.message);    

        }
    }

    
    // update product by id 
    export const updateProductById = async (req, res) => {
        const id = req.params.id;
     try {
            let product = await Product.findByIdAndUpdate(id, req.body, { new: true });
            if(!product) return res.json({message: "No product found", success:false});

            res.json({ message: "Specific Product Updated SUCCESSFULLY", product, success:true });


        } catch (error) {
            res.json(error.message);    

        }
    
    };

    // delete product by id 
    export const deleteProductById = async (req, res) => {
    
      const id = req.params.id;
     try {
            let product = await Product.findByIdAndDelete(id);
            if(!product) return res.json({message: "No product found", success:false});

            res.json({ message: "Specific Product Deleted SUCCESSFULLY", product, success:true });


        } catch (error) {
            res.json(error.message);    

        }
    
    }