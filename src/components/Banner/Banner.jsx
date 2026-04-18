import CommonBtn from "../CommonBtn/CommonBtn";
import bannerImg from "../../assets/image/banner.jpg"
import BannerLeft from "./BannerLeft";

const Banner = ({ count }) => {
    return (
        <div className="flex justify-between items-center px-10 gap-12">
            <BannerLeft></BannerLeft>
            <div className="right w-1/2">
                <img src={bannerImg} alt="" />
            </div>
        </div>
    );
};

export default Banner;