export default function Footer(){
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto p-4 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} ABC - جميع الحقوق محفوظة
      </div>
    </footer>
  )
}
