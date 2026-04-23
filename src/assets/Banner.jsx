 import bannerImg from "./banner.png";
import playIcon from "./Play.png";

    

const SmallBanner = () => {
  

  return (
    
    <div className="hero bg-base-200 min-h-screen py-5">
      
      <div className="mb-80 pr-180">
        <span className="h-8 w-64 text-blue-800 bg-blue-100 border-blue-500 rounded-full flex items-center justify-center text-sm">
          New: AI-Powered Tools Available
        </span>
      </div>

      <div className="hero-content flex-col flex gap-6 lg:flex-row-reverse">
        
        <img
          src={bannerImg}
          alt="Banner Image"
          className="max-w-sm rounded-lg shadow-2xl"
        />

        <div className="py-6">
          <h1 className="text-7xl font-bold">
            Supercharge Your <br /> Digital Workflow
          </h1>

          <p className="py-6 text-[#627382FF]">
            Access premium AI tools, design assets, templates, and productivity.
            <br />software—all in one place. Start creating faster today.
          </p>

          <div className="flex gap-4">
            <button className="btn btn-primary rounded-full">
              Explore Products
            </button>

            <button className="btn btn-outline btn-primary rounded-full flex items-center gap-2">
              <img src={playIcon} alt="Play Video" className="w-5 h-5" />
              Watch Demo
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default SmallBanner