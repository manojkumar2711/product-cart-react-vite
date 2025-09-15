
import Cookies from "js-cookie";

const CART_COOKIE = "cartData";

export const saveCartToCookies = (cart) => {
  Cookies.set(CART_COOKIE, JSON.stringify(cart), { expires: 7, path: "/" });
};

export const loadCartFromCookies = () => {
  const cart = Cookies.get(CART_COOKIE);
  return cart ? JSON.parse(cart) : null;
};

export const clearCartCookies = () => {
  Cookies.remove(CART_COOKIE, { path: "/" });
};
