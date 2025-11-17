const Footer = () => {
  return (
    <div className="absolute bottom-10 flex justify-center items-center w-full shadow-lg pt-10" style={{boxShadow: '0 -4px 6px -1px rgba(0, 0, 0, 0.1)'}}>
      <ul className="grid grid-cols-5 gap-8 max-w-4xl" >
        <li><a href="#">About Us</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">FAQ</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Support</a></li>
        <li><a href="#">Feedback</a></li>
        <li><a href="#">Social Media</a></li>
        <li><a href="#">Terms & Conditions</a></li>
      </ul>
    </div>
  )
}

export default Footer