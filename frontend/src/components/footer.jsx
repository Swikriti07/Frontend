const footer = function footer() {
  return (
    <>
      <footer className="footer sm:footer-horizontal footer-center bg-yellow-50 text-base-content p-4">
        <aside>
          <p>
            Copyright © {new Date().getFullYear()} - All right reserved by ACME
            Industries Ltd
          </p>
        </aside>
      </footer>
    </>
  );
};

export default footer;
