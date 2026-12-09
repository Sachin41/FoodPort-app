import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart } from '../slices/cartSlice';
import { addItemToCart, removeItemFromCart, clearCart } from '../slices/cartSlice';
// import { IMAGE_CDN_URL } from '../config/constant';

const RestaurantMenuItemList = ({ restInfo, items }) => {
    const user = useSelector((state) => state.auth.user);
    let { cartItems, loading } = useSelector((state) => state.cart);

    const { restId, restName } = restInfo;
    const dispatch = useDispatch();


    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            dispatch(fetchCart());
        }
    }, [dispatch, user])


const checkCart = async (cartItems, restId, restName) => {
    if (cartItems.length > 0) {
        const restaurantId = cartItems[0]?.restaurantId;

        if (String(restId) !== String(restaurantId)) {
            const confirmed = window.confirm(
                `Your cart contains dishes from another restaurant.
                Do you want to discard them and add dishes from ${restName}?`
            );

            if (!confirmed) return false;

            // Wait until the backend successfully clears the cart
            await dispatch(clearCart()).unwrap();
        }
    }

    return true;
};

    const handleRemoveFromCart = (itemId) => {
        dispatch(removeItemFromCart(itemId))
    }
const handleAddToCart = async (item) => {
    if (!user) {
        alert("Login required");
        return;
    }

    try {
        const proceed = await checkCart(cartItems, restId, restName);

        if (!proceed) return;

        await dispatch(
            addItemToCart({
                restaurantName: restName,
                restaurantId: restId,
                menuItemId: item.id || item.menuItemId,
                name: item.name,
                image: "...",
                category: item.category,
                description: item.description,
                price: item.price,
                quantity: 1
            })
        ).unwrap();

    } catch (error) {
        console.error("Add to cart failed:", error);
        alert(error || "Unable to update cart. Please try again.");
    }
};

    return (
        <div>
            {items?.map((item, ind) => {
                const { id, name, price, imageId, description } = item?.card?.info;
                const cartItem = cartItems?.find(item => item.menuItemId === id);
                { console.log("cart Item:", cartItem) }
                return (
                    <div key={id} className={`flex justify-between items-center gap-[50px] py-[20px] ${ind === items.length - 1 ? ' ' : 'border-b border-[#5b5b5b]'}`} >
                        <div className="flex flex-col gap-[5px] w-[75%]">
                            <p className="text-[20px] font-bold text-gray-700">{name}</p>
                            <p className="font-semibold text-black">{price}</p>
                            <p className="text-gray-600 font-medium">
                                {(description && description.slice(0, 140)) || "Dummy Data"}
                            </p>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <img
                                className="w-[150px] h-[100px] object-cover rounded-[8px]"
                                // src={IMAGE_CDN_URL + imageId}
                                src={"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"}
                                alt={name}
                            />
                            {
                                cartItem ?
                                    (
                                        <div className="!bg-white text-green-600 font-semibold rounded-md relative bottom-[15px] flex items-center justify-between">
                                            <button className="!rounded-r-none !bg-white px-[12px] py-[5px] cursor-pointer border-none hover:bg-gray-300 hover:text-green-800 transition-all 0.3s"
                                                onClick={() => handleRemoveFromCart(cartItem.menuItemId)}>
                                                -
                                            </button>
                                            <span className="px-2">{cartItem.quantity}</span>
                                            <button className="!rounded-l-none !bg-white px-[12px] py-[5px] cursor-pointer border-none hover:bg-gray-300 hover:text-green-800 transition-all 0.3s"
                                                onClick={() => handleAddToCart(cartItem)}>+</button>
                                        </div>
                                    )
                                    : (
                                        <button
                                            className="w-[100px] text-green-600 !bg-white font-semibold rounded-md text-[1.2rem] px-[30px] py-[5px] cursor-pointer border-none relative bottom-[15px] hover:bg-gray-300 hover:text-green-800 transition-all 0.3s"
                                            onClick={() => handleAddToCart(item?.card?.info)}
                                        >
                                            ADD
                                        </button>
                                    )}

                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default RestaurantMenuItemList
