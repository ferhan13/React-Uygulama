










import { createDataFunc, updateDataFunc } from '../redux/dataSlice'
import ProductCard from '../components/ProductCard'
import { useDispatch, useSelector } from 'react-redux'
import Modal from '../components/Modal';
import Input from '../components/Input';
import Button from '../components/Button';
import { useEffect, useState } from 'react';
import { modalFunc } from '../redux/modalSlice';
import { useLocation, useNavigate } from 'react-router-dom';

const Product = () => {
  const { modal } = useSelector((state) => state.modal);
  const { data, keyword } = useSelector((state) => state.data);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const [productInfo, setProductInfo] = useState({
    name: "",
    price: "",
    url: ""
  });

  // URL'den gelen update id'si (string → number)
  const loc = location?.search.split("=")[1];
  const idNum = Number(loc);

  const onChangeFunc = (e, type) => {
    if (type === "url") {
      const file = e.target.files[0];
      if (!file) return;

      setProductInfo((prev) => ({
        ...prev,
        url: URL.createObjectURL(file)
      }));
    } else {
      setProductInfo((prev) => ({
        ...prev,
        [e.target.name]: e.target.value
      }));
    }
  };

  // Güncelleme moduna girince productInfo'yu doldur
  useEffect(() => {
    if (loc && data.length > 0) {
      const found = data.find((dt) => dt.id === idNum);
      if (found) setProductInfo(found);
    }
  }, [loc, data]);

  const buttonFunc = () => {
    dispatch(createDataFunc({ ...productInfo, id: data.length + 1 }));
    dispatch(modalFunc());
  };

  const buttonUpdateFunc = () => {
    dispatch(updateDataFunc({ ...productInfo, id: idNum }));
    dispatch(modalFunc());
    navigate('/');
  };

  const contentModal = (
    <>
      <Input
        value={productInfo.name}
        type="text"
        placeholder="Ürün Ekle"
        name="name"
        onChange={(e) => onChangeFunc(e, "name")}
      />

      <Input
        value={productInfo.price}
        type="text"
        placeholder="Fiyat Ekle"
        name="price"
        onChange={(e) => onChangeFunc(e, "price")}
      />

      <Input
        type="file"
        name="url"
        onChange={(e) => onChangeFunc(e, "url")}
      />

      <Button
        btnText={loc ? "Ürünü Güncelle" : "Ürün Oluştur"}
        onClick={loc ? buttonUpdateFunc : buttonFunc}
      />
    </>
  );
  

  const filteredItems = data.filter(dt => dt.name.toLowerCase().includes(keyword))

  return (
    <div>
      <div className="flex items-center flex-wrap">
        {
        filteredItems?.map((dt, i) => (
          <ProductCard key={i} dt={dt} />
        ))}
      </div>

      {modal && (
        <Modal
          content={contentModal}
          title={loc ? "Ürün Güncelle" : "Ürün Oluştur"}
        />
      )}
    </div>
  );
}

export default Product;


