import Container from "./ui/Container";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#4b426c] to-[#6c5fa3]
 text-white py-12">
      <Container className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Cakap</h3>
          <p className="text-sm">
            An e-learning platform connecting students with expert teachers
            worldwide.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>About</li>
            <li>Courses</li>
            <li>Pricing</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <p className="text-sm">support@cakap.com</p>
          <p className="text-sm mt-1">+62 812-3456-7890</p>
        </div>
      </Container>
      <div className="mt-10 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Cakap. All rights reserved.
      </div>
    </footer>
  );
}
