


import { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { useDispatch } from "react-redux";
import { deleteDataFunc } from "../redux/dataSlice";
import { modalFunc } from '../redux/modalSlice'
import { useNavigate } from "react-router-dom";

const ProductCard = ({ dt }) => {
  const [openEdit, setOpenEdit] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const updateFunc = () => {
    dispatch(modalFunc());
    setOpenEdit(false);
    navigate(`/?update=${dt?.id}`);
  };

  const deleteFunc = () => {
    dispatch(deleteDataFunc(dt?.id));
    setOpenEdit(false);
  };

  return (
    <div className="w-[200px] h-[200px] overflow-hidden rounded-xl relative m-2">

      {/* Sağ üstte üç nokta */}
      <div
        onClick={() => setOpenEdit(!openEdit)}
        className="absolute top-2 right-2 cursor-pointer z-20"
      >
        <BsThreeDots color="white" size={24} />
      </div>

      {openEdit && (
        <div className="bg-black border border-white text-white absolute top-10 right-2 p-2 text-sm rounded-md z-30">
          <div onClick={deleteFunc} className="cursor-pointer">Sil</div>
          <div onClick={updateFunc} className="cursor-pointer mt-1">Güncelle</div>
        </div>
      )}

      {/* Ürün görseli */}
      <img
        src={dt?.url}
        className="w-full h-full object-cover"
        alt="product"
      />

      {/* Alt bilgi bandı */}
      <div className="absolute left-0 bottom-0 bg-indigo-600 text-white w-full px-2 py-1">
        <div className="text-lg font-semibold">{dt?.name}</div>
        <div>{dt?.price}$</div>
      </div>
    </div>
  );
};

export default ProductCard;


  



