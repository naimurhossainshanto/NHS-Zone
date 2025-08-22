import { useEffect, useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { useWindowScroll } from "react-use";

const Navbar = () => {
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const { y } = useWindowScroll();
  const navItems = ["Home", "About", "Contact"];

  useEffect(() => {
    if (y === 0) {
      setIsNavVisible(true);
    } else if (y > lastScrollY) {
      setIsNavVisible(false);
    } else {
      setIsNavVisible(true);
     
    }
    setLastScrollY(y);
  }, [y]);

  return (
 <div
  className={`fixed top-0 inset-x-0 z-50 transition-transform duration-500
    ${isNavVisible ? "translate-y-0 bg-transparent backdrop-blur-md" : "-translate-y-full"}` }
>
  <nav className="flex w-full h-16 items-center justify-between px-4 md:px-6">
    {/* Logo + Button */}
    <div className="flex items-center gap-4">
      <div className="flex justify-center items-center w-16 h-16 rounded-full bg-yellow-500">
        <span className="font-bold leading-[0.8] uppercase text-center text-[12px]">
          NHS
          <br />
          tach
        </span>
      </div>
      <Button
        id="product-button"
        title="Product"
        leftIcon={<TiLocationArrow />}
        containerClass="md:flex hidden justify-center items-center bg-white relative top-[-8px]"
      />
    </div>

    {/* Nav Items */}
    <div className="hidden md:flex gap-10">
      {navItems.map((item) => (
        <a
          key={item}
          href={`#${item.toLowerCase()}`}
          className="relative text-[14px] uppercase font-bold text-yellow-500 
          after:absolute after:bottom-[-3px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 
          after:bg-neutral-800 after:transition-transform after:duration-300 
          after:ease-[cubic-bezier(0.65_0.05_0.36_1)] hover:after:scale-x-100 dark:after:bg-white 
          cursor-pointer hover:text-white"
        >
          {item}
        </a>
      ))}
    </div>
  </nav>
</div>

  );
};

export default Navbar;


