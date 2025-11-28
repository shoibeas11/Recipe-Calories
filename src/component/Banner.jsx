import banner from "../assets/image/banner.jpg";
const Banner = () => {
    return (
        <div className="flex flex-col items-center">
            <div className="w-4/5 h-[500px] rounded-lg flex flex-col items-center justify-center mt-8 bg-no-repeat bg-center bg-cover " style={{ backgroundImage: `url(${banner})` }} >
                <p className="text-5xl font-bold text-white ">Discover an exceptional cooking </p>
                <p className="text-5xl font-bold text-white " >class tailored for you !</p>
                <p className="text-white text-lg pt-6 ">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem mollitia debitis esse recusandae!</p>
                <p className="text-white text-lg ">Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
                <div className="flex flex-row mt-8 gap-4 ">
                    <button className=" font-semibold bg-green-500 text-lg py-3 px-4 rounded-full">Explore Now</button>
                    <button className=" font-semibold text-white text-lg py-3 px-4 rounded-full border-2 border-white">Our Feedback</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;