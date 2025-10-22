import React from "react";
import { Outlet, useNavigation } from "react-router";
import Header from "../components/Header";
import LatestNews from "../components/LatestNews";
import Navbar from "../components/Navbar";
import LeftAside from "../components/homelayouts/LeftAside";
import RightAside from "../components/homelayouts/RightAside";
import Loading from "../pages/Loading";

const HomeLayouts = () => {
  const { state } = useNavigation();

  return (
    <div>
      <header>
        <Header />
      </header>
      <section className="my-3 w-11/12 mx-auto">
        <LatestNews />
      </section>
      <nav className="my-10 w-11/12 mx-auto">
        <Navbar />
      </nav>
      {/*  */}
      <main className="my-3 w-11/12 mx-auto  grid grid-cols-12 gap-3">
        <aside className="col-span-3 sticky top-2 h-fit">
          <LeftAside />
        </aside>
        <section className="main col-span-6">
          {state == "loading" ? <Loading /> : <Outlet />}
        </section>
        <aside className="col-span-3 sticky top-2 h-fit">
          <RightAside />
        </aside>
      </main>
    </div>
  );
};

export default HomeLayouts;
