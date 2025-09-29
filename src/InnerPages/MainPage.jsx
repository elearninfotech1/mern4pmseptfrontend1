import React from "react";
import banner from './banner.jpeg'
import innerStyles from './innerstyles.module.css'
import Services from "./Services";
const MainPage = () => {
  return <main>
    <section>
        <div className="container-fluid">
            <div className="row">
                <div className="col-md-12 p-0">
                    <img src={banner} alt="banner" className="img-fluid"/>
                </div>
            </div>
      </div>
    </section>
    <section className={`pt-3 pb-5 ${innerStyles.services}`}>
        <Services />
      </section>
  </main>;
};

export default MainPage;
