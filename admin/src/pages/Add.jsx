import { useState } from 'react'
import { assets } from '../assets/assets'
import NavBar from '../components/NavBar'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { motion } from 'motion/react'

const Add = ({ token, fetchingProducts, setToken }) => {

  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [foto1, setfoto1] = useState(false);
  const [foto2, setfoto2] = useState(false);
  const [foto3, setfoto3] = useState(false);
  const [foto4, setfoto4] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Men');
  const [subCategory, setSubCategory] = useState('Topwear');
  const [brand, setBrand] = useState('Nike');
  const [sizes, setSizes] = useState([]);
  const [type, setType] = useState('Shoes');
  const [bestseller, setBestSeller] = useState(false);
  const [stars, setStars] = useState('0');
  const [count, setCount] = useState('');

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();

      const formData = new FormData();

      formData.append('name', name);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('category', category);
      formData.append('subCategory', subCategory);
      formData.append('brand', brand);
      formData.append('type', type);
      formData.append('sizes', JSON.stringify(sizes));
      formData.append('bestSeller', bestseller);
      formData.append('stars', stars);
      formData.append('count', count);

      image1 && formData.append('image1', image1);
      image2 && formData.append('image2', image2);
      image3 && formData.append('image3', image3);
      image4 && formData.append('image4', image4);

      foto1 && formData.append('foto1', foto1);
      foto2 && formData.append('foto2', foto2);
      foto3 && formData.append('foto3', foto3);
      foto4 && formData.append('foto4', foto4);

      const response = await axios.post(backendUrl + '/api/product/add', formData, { headers: { token } });
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchingProducts();
        setName('');
        setDescription('');
        setPrice('');
        setCategory('Men');
        setSubCategory('Topwear');
        setBrand('Nike');
        setType('Shoes');
        setSizes([]);
        setBestSeller(false);
        setStars('0');
        setCount('');

        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);

        setfoto1(false);
        setfoto2(false);
        setfoto3(false);
        setfoto4(false);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <div className='overflow-auto relative z-10 flex-1'>
        <NavBar setToken={setToken} />

        <motion.form
          onSubmit={onSubmitHandler}
          className='max-w-7xl flex flex-col gap-6  py-10 px-4 lg:px-8'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div>
            <p className='text-sm mb-5'>Upload Images</p>

            <div className='flex flex-col gap-4'>
              <div className='flex gap-2'>
                <label htmlFor='image1' className='cursor-pointer'>
                  <img src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} className='w-[95px]' />
                  <input type="file" onChange={(e) => setImage1(e.target.files[0])} id='image1' hidden />
                </label>

                <label htmlFor='image2' className='cursor-pointer'>
                  <img src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} className='w-[95px]' />
                  <input type="file" onChange={(e) => setImage2(e.target.files[0])} id='image2' hidden />
                </label>

                <label htmlFor='image3' className='cursor-pointer'>
                  <img src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} className='w-[95px]' />
                  <input type="file" onChange={(e) => setImage3(e.target.files[0])} id='image3' hidden />
                </label>

                <label htmlFor='image4' className='cursor-pointer'>
                  <img src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} className='w-[95px]' />
                  <input type="file" onChange={(e) => setImage4(e.target.files[0])} id='image4' hidden />
                </label>
              </div>

              <div className='flex gap-2'>
                <label htmlFor='foto1' className='cursor-pointer'>
                  <img src={!foto1 ? assets.upload_area : URL.createObjectURL(foto1)} className='w-[95px]' />
                  <input type="file" onChange={(e) => setfoto1(e.target.files[0])} id='foto1' hidden />
                </label>

                <label htmlFor='foto2' className='cursor-pointer'>
                  <img src={!foto2 ? assets.upload_area : URL.createObjectURL(foto2)} className='w-[95px]' />
                  <input type="file" onChange={(e) => setfoto2(e.target.files[0])} id='foto2' hidden />
                </label>

                <label htmlFor='foto3' className='cursor-pointer'>
                  <img src={!foto3 ? assets.upload_area : URL.createObjectURL(foto3)} className='w-[95px]' />
                  <input type="file" onChange={(e) => setfoto3(e.target.files[0])} id='foto3' hidden />
                </label>

                <label htmlFor='foto4' className='cursor-pointer'>
                  <img src={!foto4 ? assets.upload_area : URL.createObjectURL(foto4)} className='w-[95px]' />
                  <input type="file" onChange={(e) => setfoto4(e.target.files[0])} id='foto4' hidden />
                </label>
              </div>
            </div>
          </div>

          <div>
            <p className='text-sm mb-2'>Product name</p>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Type Here...' className='bg-gray-100 border border-gray-700 outline-none px-3 py-2 rounded-lg text-sm w-full md:w-[400px]' />
          </div>

          <div>
            <p className='text-sm mb-2'>Product description</p>
            <textarea placeholder='Type Here...' value={description} onChange={(e) => setDescription(e.target.value)} className='bg-gray-100 border border-gray-700 outline-none px-3 py-2 rounded-lg text-sm w-full md:w-[400px]'></textarea>
          </div>

          <div className='flex flex-col items-start md:flex-row md:items-center gap-5'>
            <div className='flex items-start gap-4 '>
              <div>
                <p className='text-sm mb-2'>Category</p>

                <select value={category} onChange={(e) => setCategory(e.target.value)} className='bg-gray-100 border border-gray-700 outline-none cursor-pointer pl-2 py-2 rounded-lg text-sm w-[160px] md:w-[120px]'>
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Kids">Kids</option>
                </select>
              </div>

              <div>
                <p className='text-sm mb-2'>Sub Category</p>

                <select value={subCategory} onChange={(e) => setSubCategory(e.target.value)} className='bg-gray-100 border border-gray-700 outline-none cursor-pointer pl-2 py-2 rounded-lg text-sm w-[160px] md:w-[120px]'>
                  <option value="Topwear">Topwear</option>
                  <option value="Bottomwear">Bottomwear</option>
                  <option value="Winterwear">Winterwear</option>
                </select>
              </div>
            </div>

            <div className='flex items-center gap-4'>
              <div>
                <p className='text-sm mb-2'>Price</p>
                <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" placeholder='Type Here...' className='bg-gray-100 border border-gray-700 outline-none cursor-pointer pl-2 py-2 rounded-lg text-sm w-[160px] md:w-[120px]' />
              </div>

              <div className='md:hidden'>
                <p className='text-sm mb-2'>Product Brand</p>
                <select value={brand} onChange={(e) => setBrand(e.target.value)} className='bg-gray-100 border border-gray-700 outline-none cursor-pointer pl-2 py-2 rounded-lg text-sm w-[160px] md:w-[120px]'>
                  <option value="Nike">Nike</option>
                  <option value="Adidas">Adidas</option>
                  <option value="New Balance">New Balance</option>
                </select>
              </div>
            </div>
          </div>

          <div className='flex flex-col items-start md:flex-row gap-5'>
            <div className='hidden md:block'>
              <p className='text-sm mb-2'>Product Brand</p>
              <select value={brand} onChange={(e) => setBrand(e.target.value)} className='bg-gray-100 border border-gray-700 outline-none cursor-pointer pl-2 py-2 rounded-lg text-sm w-[160px] md:w-[120px]'>
                <option value="Nike">Nike</option>
                <option value="Adidas">Adidas</option>
                <option value="New Balance">New Balance</option>
              </select>
            </div>

            <div>
              <p className='text-sm mb-2'>Product Type</p>
              <select value={type} onChange={(e) => setType(e.target.value)} className='bg-gray-100 border border-gray-700 outline-none cursor-pointer pl-2 py-2 rounded-lg text-sm w-[160px] md:w-[180px]'>
                <option value="Shoes">Shoes</option>
                <option value="Clothings">Clothings</option>
                <option value="Sports Shoes">Sports Shoes</option>
              </select>
            </div>
          </div>


          <div className='flex items-start gap-5'>
            <div>
              <p className='text-sm mb-2'>Product ratings</p>
              <select value={stars} onChange={(e) => setStars(e.target.value)} className='bg-gray-100 border border-gray-700 outline-none cursor-pointer pl-2 py-2 rounded-lg text-sm w-[160px] md:w-[120px]'>
                <option value="0">0</option>
                <option value="0.5">0.5</option>
                <option value="1">1</option>
                <option value="1.5">1.5</option>
                <option value="2">2</option>
                <option value="2.5">2.5</option>
                <option value="3">3</option>
                <option value="3.5">3.5</option>
                <option value="4">4</option>
                <option value="4.5">4.5</option>
                <option value="5">5</option>
              </select>
            </div>

            <div>
              <p className='text-sm mb-2'>Product count</p>
              <input value={count} onChange={(e) => setCount(e.target.value)} type="number" placeholder='Type Here...' className='bg-gray-100 border border-gray-700 outline-none cursor-pointer pl-2 py-2 rounded-lg text-sm w-[160px] md:w-[120px]' />
            </div>
          </div>

          <div className='mb-2'>
            <p className='text-sm mb-2'>Shoes Sizes</p>

            <div className='grid grid-cols-4 md:grid-cols-[0.2fr_0.2fr_0.2fr_0.2fr_0.2fr_2fr] gap-y-3 gap-x-3 text-sm'>
              <div className='w-20'
                onClick={() => setSizes(prev => prev.includes('UK 5.5') ? prev.filter(item => item !== 'UK 5.5') : [...prev, 'UK 5.5'])}
              >
                <p className={`${sizes.includes('UK 5.5') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 5.5</p>
              </div>

              <div className='w-20' onClick={() => setSizes(prev => prev.includes('UK 6') ? prev.filter(item => item !== 'UK 6') : [...prev, 'UK 6'])}>
                <p className={`${sizes.includes('UK 6') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 6</p>
              </div>

              <div className='w-20' onClick={() => setSizes(prev => prev.includes('UK 6.5') ? prev.filter(item => item !== 'UK 6.5') : [...prev, 'UK 6.5'])}>
                <p className={`${sizes.includes('UK 6.5') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 6.5</p>
              </div>

              <div className='w-20' onClick={() => setSizes(prev => prev.includes('UK 7') ? prev.filter(item => item !== 'UK 7') : [...prev, 'UK 7'])}>
                <p className={`${sizes.includes('UK 7') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 7</p>
              </div>

              <div className='w-20' onClick={() => setSizes(prev => prev.includes('UK 7.5') ? prev.filter(item => item !== 'UK 7.5') : [...prev, 'UK 7.5'])}>
                <p className={`${sizes.includes('UK 7.5') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 7.5</p>
              </div>

              <div className='hidden md:block'>

              </div>

              <div className='w-20' onClick={() => setSizes(prev => prev.includes('UK 8') ? prev.filter(item => item !== 'UK 8') : [...prev, 'UK 8'])}>
                <p className={`${sizes.includes('UK 8') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 8</p>
              </div>

              <div className='w-20' onClick={() => setSizes(prev => prev.includes('UK 8.5') ? prev.filter(item => item !== 'UK 8.5') : [...prev, 'UK 8.5'])}>
                <p className={`${sizes.includes('UK 8.5') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 8.5</p>
              </div>

              <div className='w-20' onClick={() => setSizes(prev => prev.includes('UK 10') ? prev.filter(item => item !== 'UK 10') : [...prev, 'UK 10'])}>
                <p className={`${sizes.includes('UK 10') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 10</p>
              </div>

              <div className='w-20' onClick={() => setSizes(prev => prev.includes('UK 10.5') ? prev.filter(item => item !== 'UK 10.5') : [...prev, 'UK 10.5'])}>
                <p className={`${sizes.includes('UK 10.5') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 10.5</p>
              </div>

              <div className='w-20' onClick={() => setSizes(prev => prev.includes('UK 12') ? prev.filter(item => item !== 'UK 12') : [...prev, 'UK 12'])}>
                <p className={`${sizes.includes('UK 12') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>UK 12</p>
              </div>
            </div>

            <div className='mt-6'>

              <p className='text-sm mb-2'>Clothings Sizes</p>

              <div className='grid grid-cols-4 md:grid-cols-[0.2fr_0.2fr_0.2fr_0.2fr_0.2fr_2fr] gap-y-3 gap-x-3 text-sm'>
                <div className='w-20' onClick={() => setSizes(prev => prev.includes('S') ? prev.filter(item => item !== 'S') : [...prev, 'S'])}>
                  <p className={`${sizes.includes('S') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>S</p>
                </div>

                <div className='w-20' onClick={() => setSizes(prev => prev.includes('M') ? prev.filter(item => item !== 'M') : [...prev, 'M'])}>
                  <p className={`${sizes.includes('M') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>M</p>
                </div>

                <div className='w-20' onClick={() => setSizes(prev => prev.includes('L') ? prev.filter(item => item !== 'L') : [...prev, 'L'])}>
                  <p className={`${sizes.includes('L') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>L</p>
                </div>

                <div className='w-20' onClick={() => setSizes(prev => prev.includes('XL') ? prev.filter(item => item !== 'XL') : [...prev, 'XL'])}>
                  <p className={`${sizes.includes('XL') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>XL</p>
                </div>

                <div className='w-20' onClick={() => setSizes(prev => prev.includes('2XL') ? prev.filter(item => item !== '2XL') : [...prev, '2XL'])}>
                  <p className={`${sizes.includes('2XL') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>2XL</p>
                </div>

                <div className='hidden md:block'>

                </div>

                <div className='w-20' onClick={() => setSizes(prev => prev.includes('3XL') ? prev.filter(item => item !== '3XL') : [...prev, '3XL'])}>
                  <p className={`${sizes.includes('3XL') ? 'bg-slate-400' : 'bg-slate-200'} border border-gray-700 rounded-lg px-2 py-2 cursor-pointer text-center`}>3XL</p>
                </div>
              </div>
            </div>
          </div>

          <div className='flex items-center gap-1'>
            <input type="checkbox" id='bestseller' onChange={() => { }} checked={bestseller === true} />
            <label onClick={() => setBestSeller(prev => !prev)} className='text-base font-medium cursor-pointer' htmlFor="bestseller">Add to bestseller</label>
          </div>

          <button type='submit' className='bg-black text-white w-full text-sm max-w-[200px] px-3 py-2 border-none rounded-md'>Add</button>

        </motion.form>
      </div>
    </>
  )
}

export default Add