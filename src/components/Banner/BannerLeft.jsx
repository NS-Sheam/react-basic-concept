import CommonBtn from "../CommonBtn/CommonBtn";

const BannerLeft = () => {
    return (
        <div className="left w-1/2 space-y-4">
            <h2 className="text-4xl font-bold">
                React Basic Concept
            </h2>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero fugiat doloribus ea veniam. Optio enim eligendi excepturi, nobis, exercitationem debitis illum nam vitae minima impedit commodi animi? Reprehenderit, alias illo?
            </p>
            {/* // Show More  */}
            <CommonBtn
                title="Show More"
            ></CommonBtn>
        </div>
    );
};

export default BannerLeft;