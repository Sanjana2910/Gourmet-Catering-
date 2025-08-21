function Contact() {
  return (
    <section id="contact" className="max-w-[1100px] mx-auto px-4">
      <div className="container mx-auto px-4 md:px-0 ">
        <h2 className="text-4xl font-serif mb-2 tracking-widest">Contact</h2>
        <br/>
        <br/>
            <p className="text-sm mb-6 " style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>We offer full-service catering for any event, large or small. We understand your needs and we will cater the food to satisfy the biggerst criteria of them all, both look and. <br/>Do not hesitate to contact us.</p>
            

        <p className=" font-semibold mb-2 text-slate-500">
          Catering Service, 42nd Living St, 43043 New York, NY
        </p>
        <br/>
        <p className="text-sm mb-6">
          You can also contact us by phone 00553123-2323 or email catering@catering.com, 
          or you can send us a message here:
        </p>
        <form action="/action_page.php" target="_blank" className="space-y-6">
  <p>
    <input
      className="w-full border-b border-gray-300  focus:border-blue-900  outline-none p-4 placeholder-gray-500 text-sm hover:border-2 hover:border-blue-900"
      type="text"
      placeholder="Name"
      required
      name="Name"
    />
  </p>
  <p>
    <input
      className="w-full border-b border-gray-300  focus:border-blue-900  outline-none p-4 placeholder-gray-500 text-sm hover:border-2 hover:border-blue-900"
      type="number"
      placeholder="How many people"
      required
      name="People"
    />
  </p>
  <p>
    <input
      className="w-full border-b border-gray-300 hover:border-2 hover:border-blue-900 outline-none p-4 placeholder-gray-500 text-sm focus:border-blue-500"
      type="datetime-local"
      placeholder="Date and time"
      required
      name="date"
      defaultValue="2020-11-16T20:00"
    />
  </p>
  <p>
    <input
      className="w-full border-b border-gray-300 hover:border-2 hover:border-blue-900 outline-none p-4 placeholder-gray-500 text-sm "
      type="text"
      placeholder="Message / Special requirements"
      required
      name="Message"
    />
  </p>
  <p>
    <button
      className="bg-gray-200 text-black px-4 py-2   rounded hover:bg-gray-300 transition-colors text-sm"
      type="submit"
    >
      SEND MESSAGE
    </button>
  </p>
</form>
      </div>
      <br/>
      <br/>
      <br/>
    </section>
    
  );
}

export default Contact;

