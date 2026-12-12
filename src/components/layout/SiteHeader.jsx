import { useState } from "react";
import { motion } from "framer-motion";
import ArrowLink from "../common/ArrowLink.jsx";
import Brand from "../common/Brand.jsx";

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <div className="header-inner">
        <Brand onClick={closeMenu} />
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen} onClick={() => setMenuOpen((isOpen) => !isOpen)}>
          <span />
          <span />
        </button>
        <nav className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="주 메뉴">
          <a href="#story" onClick={closeMenu}>
            브랜드 이야기
          </a>
          <a href="#menu" onClick={closeMenu}>
            메뉴
          </a>
          <a href="#franchise" onClick={closeMenu}>
            가맹 안내
          </a>
          <ArrowLink className="nav-cta" href="#franchise" onClick={closeMenu}>
            창업 상담하기
          </ArrowLink>
        </nav>
      </div>
    </motion.header>
  );
}

export default SiteHeader;
