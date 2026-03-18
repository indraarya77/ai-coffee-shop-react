import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVkxEJ5Fi-G-Da1L5JvK-ClwyXxr4-_dKglB_lCh5PrHgLFIHNF8BYz3SpN_fcyp_lzjEJZOWM14Wrs4cv4KASyJQFyt5Xyf2dU5enrpPB0AmJ16des0SINDI_ybwdPbw3Fx7f_8HkWUuDrpDWbIX4MjuFZHCRQZxYIudStDy2BfwZr1gkr5USQRXEfJvU0VM7comXC2EcTdck-OjCiudnc1ysdv1IaKiixExFO6ZJiGLyYjVUg9my3Gj3FzQ4o1o6NeYKyq1s4LVk" 
          alt="Coffee pouring" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Crafted for the <br />
            <span className="italic font-light">curious</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
            We source the finest beans from sustainable farms around the world, roasting them with precision to bring out their unique character.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/menu" 
              className="px-8 py-4 bg-[#b84b14] text-white rounded-full font-medium hover:bg-[#9a3e10] transition-colors w-full sm:w-auto text-center"
            >
              Order Now
            </Link>
            <a 
              href="#story" 
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white rounded-full font-medium hover:bg-white/20 transition-colors w-full sm:w-auto text-center"
            >
              Our Story
            </a>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-sm font-bold tracking-widest text-[#b84b14] uppercase mb-4">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-[#2d1a12] mb-6 tracking-tight">
              More than just <br />a cup of coffee.
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              It started with a simple idea: coffee should be an experience, not just a morning routine. We travel the globe to build relationships with farmers who share our commitment to quality and sustainability.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Every bean we roast is a testament to the hard work of the people who grew it. We're just here to make sure their story is told in every cup.
            </p>
            <Link to="/about" className="inline-flex items-center font-medium text-[#b84b14] hover:text-[#9a3e10] transition-colors group">
              Read the full story 
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="order-1 md:order-2 relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9JnYd9jQZ9VKd6CRNiEyxrKk_oDLvVmdKJXrBXF1P94qCzchw9FfCrXacniYB70iFWBX4b1RgTe-S5KHteGyGw3xtT2KLKtm5oNacHIV5P5-Nc324xXcVGY4xEr8OkSkFys0NZJFaH2V4NBy0sdSd5-9u0A9KD0XzcLrPTDyY3DCY0EtNR3ll_uKSVFPCzervY_zpAtZ4Xqu24krAHFLmM9Zefb6rDvqbq2b39OkmRmRgBaTLTraqNRLXvQ8HDbH6_ip2eDYY0V-V" 
                alt="Barista making coffee" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[#fdf8f5] rounded-full -z-10"></div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-[#fdf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-[#b84b14] uppercase mb-4">Inside Our Walls</h2>
            <h3 className="text-4xl font-bold text-[#2d1a12] tracking-tight">Where the magic happens</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGGXNC-Xl1S_ri2US4mZ_YDWwVQvR1xzM3pKGDEIn69sf68SdsX4EUqWTvBeiEnu1vzD5xb-H8Wik1Pmo2nrLfnHilfplNHetLpP8voWeJadkueU8WmXVAx3a6O8ecwLmx_3Uti7UVAwwaRhSU46Ya-6GtCe0yZIAfldfE3V5vtTLUNs_f0OvutlcrDAyZ8BNeGXY5U-oFrQ1CD6ck5T4BqmCTD9VM-aosRswCAdLuKWEB0pRLkdlQuVM73GZAgLuA1TX8QPWzO1z0" alt="Gallery" className="w-full aspect-square object-cover rounded-xl" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXQCAlrvC2c5EfgwOa2onVkQKeFw3IPf8EoFx_4INpB24ewAFsxshCLwtdVy2RRAnkoDxD8APEDefSBDWXVkYplZFkVdWZSgQvpCrVR0JWc4ThjjGMpO7UKiG6OYkjvYcxk5BAc2WI6D1fJiCcJYJXk8Bar1yi-OyVBo1rlFgmfhAof8EZakKnadER2F_Ia3Y8-7WCKj-P7B0fZX888kV_hgzrotOi0QM_7FC8NIjkdeSRAd89ISzBiGOFIKnc2IUxKpvkAeKZKD9H" alt="Gallery" className="w-full aspect-square object-cover rounded-xl" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW20V5nKuOyeN6pXUn8m1Zeo-RoI2fD6fu-KHfX5MVABNnNxA4ngEyrB7beEw_uuilKro2dtWwHaVqyps8vTuBa2NXx2jLjW9oz5T5RZDsdBO1A2gvsudQcJ8ADjbY2DSoN-hWysOVo5sd1ThdBhIU-vTIbv7bSnIy1F4Cyur5v-U__tgjO0KKkc1GwTAaRVo9vqiC0j2CNisar-ac09WemxOWrN-wo7jDFJyArymYUUF8WBzmGbN3pPbArA53hdjAKyAzAPPPW2GD" alt="Gallery" className="w-full aspect-square object-cover rounded-xl" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZix1Fu3LO1SfIF6KHwZY6PVmhodxd-H9BW6EoQERz0pnnd3Nb81c_xnqw9cRZhSpAkligtZ1nr7Hmlje5WVW90s-OTC_qwdyX0OBjjv7uzK-EKCvKap3aC6e8Sa7mrq2aPApSsiAdaLTFl0hCrslWoxdwlPeByPMLvm7mIRM6IrpjPzGBv1mOApMRYEzX_dVYZfZ3hV6gex-RfUvntUqdqQSIRkV4xGwd1cdF05FlSOaz5Kdq8BAuQnphN_lUyUQg9oOd1jwISBV9" alt="Gallery" className="w-full aspect-square object-cover rounded-xl" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSUg2LYpIlFJQTgz4DkEjo79C58cIesawQfDP1aXAFmoa8eOFaeD7cIiANflsR00qz3TdmLoKTiaPwIFdnWNyZRPG_4OZa_R0QvQa3FQMpQxESE0-Atvu1sQhi6fhLq-D0bJX7jktJrw5GacCx7kqlenhXX4foQ4UnPfcKHpHeD_ZxfBPAlXtdiyj8XZTLs7TgIoaE2ES8JjKQSGKEnx8yRwa4s8tqHBkEePAAWSJZb83rK4wYShjwVD5in2Zq6FbB4H1C2PRCbzFe" alt="Gallery" className="w-full aspect-square object-cover rounded-xl" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB52dXBXjnPYmRdZHTlcq0JiCPcrjliYvtlHhgKmn2waQYksKgx-UGtLL8HJJ1i2iBCck5-yo7f3OGYl-GsVkU6FiKAcPOcP71qY06dpEd72fj6q0zdTD7l60rNjxuJ4gsdC0ptIR77WQ1AbPBuk6mDNnX39KRMw7X8ftXuA4H4b_Uqxg9XcFRnyDCZS7cQ2bHTdW3XsiHV42qjC31LUisykW6-iGZRS11k5z8RowmvJeOlwR9kAIqvi5x9VsL7Jh9XMIUCS1gXJ0nk" alt="Gallery" className="w-full aspect-square object-cover rounded-xl" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPOzUfjCq1KJB7W8EYvQcJrmgSAQyp7zJxouJPs_dlcCUQdtdQJeW2uzpMGQpo8jPHC0MaOcmJYlwoPNun2GVH3kx06M6DuDuWh2aKdUOHKlyEKKP1U6_OmQGYMY1Jv48K61obXgGNFZZv-2y4jjGZyJ2kRQtfwIiqD31567oAyaxehEgMwxmKpa4UVh1kZ_AmzXM5ZeUq7M7xnT3fQNuoVn2NiSyVUWM1IZyYt4jaltuxOHLyrKKfbDO9QgSHfPSK57jKv-dcwYiP" alt="Gallery" className="w-full aspect-square object-cover rounded-xl" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB31nsFpBVmYdzPhXVGiD2by_Q-3Gf5CN9PTqF15IewZMqzFxBmlAtTm_YExT5b0Cus-_c_RxAg4JarG4zw8ldq53R5caFQe9yXtLk2Iq2eNW_di26yE5aMW1d8h8TQgPdfgV-KnMU8zWgCPWRvUfYlOdccLX655sTw7Kv-UypUvG6THuIDs1O-B04u7SeyiyMw_u39HC9Us_jhFjO4npFvM6QN72MfycDpeWiRHUKCIhSBbus1wo8PRlht_EdprMYT3LElAAn9Mx0L" alt="Gallery" className="w-full aspect-square object-cover rounded-xl" />
          </div>
        </div>
      </section>

      {/* Customer Favorites */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-[#b84b14] uppercase mb-4">Customer Favorites</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#2d1a12] tracking-tight">Loved by locals</h3>
          </div>
          <Link to="/menu" className="hidden md:flex items-center font-medium text-[#b84b14] hover:text-[#9a3e10] transition-colors">
            View full menu <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              id: 1,
              name: "Signature Caramel Latte",
              price: "$5.50",
              image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfNQp5Whs-xiIQMqT2zpAIA3PovurCaK-ObxVyQ9Vry-a29NRiBYebAzZz4fZqALDqhUHdypixdRMGmZ73Rue_62YYQzO7tBXCqMlGHZVfSiffFUCRY_QZRxt1JzBb0Lh1KsdjhXxeK8NFvCX-LmNgHBftH8yMOVOss6YmPUmMtNiTdI7Mb-nKVUSys_YPlJb1hmAnJRm6Qr2f03upw-8rA-HpC4IJpgnvbKVfHseosQS32MdBPqXr9BZMTy-vByvFC8-C58L19tEz"
            },
            {
              id: 2,
              name: "Ethiopia Yirgacheffe V60",
              price: "$6.00",
              image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2jOmLby4ByC6M-daJM90EQqinyGDioTvMjyNTD37UrGRvM9I-gDhs9jVnE_ERMX-B7PwAxZR75kmCESjz-dSJAq0MV_EztmUaXLBrX21a7Y8OhBY8BidWY3ksidLhIQKvCXc-eeZFMX95146zpLVOWzBD1kAWtCSlJ0KY5bhYSLYAyEZu_kRzLUj-o-dKnVDtWA4jYs7P77fK5uAyys4iqLkSuCd1RZNGMYxG3fKkFttWPfMg6n3pY9ReLQWJYbU6LieTCGnPei5B"
            },
            {
              id: 3,
              name: "Matcha Latte",
              price: "$5.00",
              image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1TJeohldGz7cEnE_nfapTJGt8sYIKV2Udz-Q6pZ6zBb10-Woyd4YfYjqgew-ooy6ldmwyHSmLYn51BEx6ZdSjUzczyUWQTSG6G8I_C8SrdrXcOWS-Md6FifBavh4PLiA4jH-YTlMBjsRa5RyetbLTyMu6gIx0r_cRDK4UFfqneW8kT7EWkcTZTudoSFE8zwQnkaOXK9TV66RsaM3iVSBJITI1z6GJOx81ULh3RuCBZLKNY5XQrgpndENtEKTQ4jy5V1tF38GBSxcF"
            }
          ].map((item) => (
            <Link key={item.id} to={`/product/${item.id}`} className="group cursor-pointer">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-gray-100">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-lg text-[#2d1a12] group-hover:text-[#b84b14] transition-colors">{item.name}</h4>
                <span className="font-medium text-gray-600">{item.price}</span>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link to="/menu" className="inline-flex items-center font-medium text-[#b84b14] hover:text-[#9a3e10] transition-colors">
            View full menu <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
