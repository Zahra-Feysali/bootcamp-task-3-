
function ProductDetail({ product ,findCategory}) {
  return (
    <div >
      <ul className="space-y-3 text-secondary-700 text-lg">
        <li>
          <span className="font-medium">title : </span>
          <span className="text-primary-900">{product.title}</span>
        </li>
        <li>
          <span className="font-medium">quantity : </span>
          <span className="text-primary-900">{product.quantity}</span>
        </li>
        <li>
          <span className="font-medium">category : </span>
          <span className="text-primary-900">{findCategory(product.categoryId)}</span>
        </li>
        <li>
          <span className="font-medium">date : </span>
          <span className="text-primary-900">{new Date(product.createdAt).toLocaleDateString("fa-IR")}</span>
        </li>
      </ul>
    </div>
  );
}

export default ProductDetail;
