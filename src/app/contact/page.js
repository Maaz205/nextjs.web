
export default function ContactPage() {
  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <div className="flex flex-col lg:flex-row gap-6">

   
        <div className="w-full lg:w-2/3 h-72 lg:h-[450px] rounded-xl overflow-hidden">
          <iframe
            className="w-full h-full"
            src="https://maps.google.com/maps?q=karachi&output=embed"
          />
        </div>

        <div className="w-full lg:w-1/3 bg-white text-black p-6 rounded-xl">

          <input className="w-full border p-2 mb-3" placeholder="Name" />
          <input className="w-full border p-2 mb-3" placeholder="Email" />
          <textarea className="w-full border p-2 mb-3" rows="4" placeholder="Message" />

          <button className="w-full bg-indigo-600 text-white py-2 rounded">
            Send
          </button>

        </div>

      </div>
    </div>
  );
}