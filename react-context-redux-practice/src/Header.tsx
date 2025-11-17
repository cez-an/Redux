import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className='flex justify-between items-center p-4 shadow-md w-full'>
      <p className='text-sm'>logo</p>

      <ul className='flex gap-8'>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <p className='text-sm'>logout</p>
    </div>
  );
};

export default Header;
