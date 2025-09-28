import { Cart } from '../Models/Cart.js';



// add to cart ie (inc qty of an itme in cart if already present else add new item)

export const addToCart = async (req, res) => { // not dynamic unlike product
    const {productId, title, price, qty} = req.body; // get all this from req.body

const userId = req.user;

let cart = await Cart.findOne({userId});

if(!cart) {
    cart = new Cart({userId, items:[]}); // if no cart, create new cart
}

// 
const itemIndex = cart.items.findIndex(item => item.productId.toString() == productId);
(item)=>item.productId.toString() == productId;


if(itemIndex > -1) {
    // If item exists in cart, update quantity
    cart.items[itemIndex].qty += qty;   
    cart.items[itemIndex].price += price*qty;

} else {
    // If item doesn't exist in cart, add new item
    cart.items.push({productId, title, price, qty});
}

await cart.save();
res.json({message: "Item added to cart", cart, success:true
});
} // next do a route for this in routes/cart.js


// get user card ie user specific card
export const getUserCart = async(req, res) => {
    const userId = req.user;

    let cart = await Cart.findOne({userId})
    if(!cart) return res.json({message:"Cart not found"})


res.json({message:"User cart fetched successfully", cart, success:true});

}

// remove product from cart
export const removeProductFromCart = async(req, res) => {
    const productId = req.params.productId;
    const userId = req.user;

// see if the user has a cart
    let cart = await Cart.findOne({userId}); // fetching from db takes time

    if(!cart) return res.json({message:"Cart not found"});

// filter out the item to be removed and keep the ones needed in cart
cart.items = cart.items.filter((item) => item.productId.toString() !== productId);

await cart.save();

res.json({message:"Product removed from cart", cart, success:true});

}

// clear cart
export const clearCart = async(req, res) => {
    const userId = req.user;

    let cart = await Cart.findOne({userId});

    if(!cart) {
        cart = new Cart({items:[]});

    } else {
        cart.items = []
    }
    await cart.save(); // save its state

    res.json({message:"Cart cleared successfully", cart, success:true});    

}


// similar to add to cart
// decrease qty of an item from cart
export const decreaseProductQty =  async(req, res) => {
    const {productId, qty} = req.body;

    const userId =  req.user;

    let cart = await Cart.findOne({userId});

    if(!cart) {
        cart = new Cart({userId, items: []}); // cart will always have items array and respective userId and 
    }
    const itemIndex = cart.items.findIndex(
        item => item.productId.toString() == productId
    );

    if (itemIndex > -1) {

        const item = cart.items[itemIndex];

        if (item.qty > qty) {
            const pricePerUnit = item.price / item.qty;

            item.qty -= qty;
            item.price = pricePerUnit * qty;
        }
        else {
            cart.items.splice(itemIndex, 1); // remove item if qty becomes 0 or less
        }

    } else {

        return res.json({message:"Invalid productId", success:false});

    }
    await cart.save();
    res.json({message:"Product quantity decreased", cart, success:true});
}

