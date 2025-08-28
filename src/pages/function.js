

export const AddToCart = (product, quantity) => {
    console.log(product)
    const addproduct = { ...product, "quantity": quantity }
    const cart = localStorage.getItem("cart")
    if (cart) {
        const CartArray = JSON.parse(cart)
        CartArray.push(addproduct)
        localStorage.setItem("cart", JSON.stringify(CartArray))
    } else {
        const array = [addproduct]
        localStorage.setItem("cart", JSON.stringify(array))
    }
    window.dispatchEvent(new Event("storage"));
}


