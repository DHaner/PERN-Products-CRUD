import { Outlet } from "react-router-dom";
export default function Layout() {
  return (
    <>
      <header className=" text-white py-6 text-3xl font-bold 
        bg-gradient-to-r from-slate-700 via-slate-800 to-gray-900">
          <div className="max-w-6xl mx-auto">
            <h1>Product Management</h1>
          </div>
      </header>
      <main className="max-w-6xl mx-auto mt-10 bg-white p-8 shadow-md rounded-md">
        <Outlet />
      </main>
    </>
  );
}
