import React from 'react';

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center text-white  rounded p-10 mt-5">
  <nav className="grid grid-flow-col gap-4">
    <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Privacy Policy</a>
  </nav>
  <nav>
    <div className="grid grid-flow-col gap-4">
      <a>
       <i class="fa-brands fa-instagram text-2xl"></i>
      </a>
      <a>
        <i class="fa-brands fa-pinterest text-2xl"></i>
      </a>
      <a>
        <i class="fa-brands fa-facebook text-2xl"></i>
      </a>
    </div>
  </nav>
  <aside>
    <p>Copyright © {new Date().getFullYear()} -  All right reserved by 2025 GreenNest.</p>
  </aside>
</footer>
    );
};

export default Footer;