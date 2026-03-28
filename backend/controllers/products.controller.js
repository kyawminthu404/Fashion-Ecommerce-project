import { v2 as cloudinary} from 'cloudinary'
import { Product } from '../models/products.model.js';

//add product
const addProduct = async (req, res) => {
  try {
    const { name, description, price, brand, sizes, type, category, subCategory, bestSeller, stars, count } = req.body;

    const foto1 = req.files.foto1 && req.files.foto1[0];
    const foto2 = req.files.foto2 && req.files.foto2[0];
    const foto3 = req.files.foto3 && req.files.foto3[0];
    const foto4 = req.files.foto4 && req.files.foto4[0];

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const fotos = [foto1, foto2, foto3, foto4].filter(item => item !== undefined);
    const images = [image1, image2, image3, image4].filter(item => item !== undefined);

    let fotoUrl = await Promise.all(
      fotos.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, { resource_type: "image"});
        return result.secure_url;
      })  
    );

    let imageUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, { resource_type: "image" });
        return result.secure_url;
      })
    );

    const ratings = {
      stars: Number(stars),
      count: Number(count)
    }

    const productDetails = {
      name,
      description,
      price: Number(price),
      foto: fotoUrl,
      image: imageUrl,
      ratings,
      brand,
      sizes: JSON.parse(sizes),
      type,
      category,
      subCategory,
      bestSeller: bestSeller === "true" ? true : false,   
      date: Date.now()
    }

    const product = await Product.create(productDetails);

     if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Adding Product Failed'
      })
    }

    res.status(201).json({
      success: true,
      message: "Added Successfully",
      product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internet server error',
      error
    })
  }
}

//list product 
const listProduct = async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      success: true,
      products
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internet server error',
      error
    })
  }
}

//remove product 
const removeProduct = async (req, res) => {
  try {
    const { id } = req.body;

    await Product.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Product Deleted Successfully!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internet server error',
      error
    })
  }
}

//view single product
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById({_id: productId});

    if (!product) {
      return res.status(400).json({
        message: "Product not found!!"
      });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internet server error',
      error
    })
  }
}

export {
  addProduct,
  listProduct,
  removeProduct,
  singleProduct
}