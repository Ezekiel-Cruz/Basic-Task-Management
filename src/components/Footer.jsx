import { HiHeart } from "react-icons/hi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer footer-center p-4 bg-base-200 text-base-content border-t border-base-300">
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-sm">
        <div className="text-base-content/70">
          © {currentYear} Task Manager. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
