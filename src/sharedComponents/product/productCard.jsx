import Link                 from "next/link";
import Image                from "next/image";
import styles               from "./productCard.module.css";
import { FaArrowRightLong } from "react-icons/fa6";

function ProductCard({ product, url }) {
  return (
    <Link href={`${url}/${product.slug}`} className={styles.card}>
      {!product.inStock && (
        <span className={`${styles.cardBadge}`}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 stroke-current rotate-180">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Out of Stock
        </span>
      )}
    
      <Image src={product.image} alt={product.altTag ?? product.name} className={styles.image} width={310} height={210} />

      <h4 className={styles.title}>{product.name}</h4>

      <div className={styles.priceWrapper}>
        <div className={styles.price}>
          <span className={styles.oldPrice}>{product.previousPrice}</span>
          <span className={styles.newPrice}>{product.price}</span>
        </div>

        {/* <Link to={`${url}/${product.name}`} className={styles.button}> */}
        <button type="button" className={styles.button}> View Details <FaArrowRightLong /></button>
      </div>
    </Link>
  )
}

export default ProductCard;