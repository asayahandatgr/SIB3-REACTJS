
const Contact = () => {
  return (
    <>
    <section id="contact" className="py-5">
  <div className="container">
    <div className="text-center mb-5">
      <h2 className="fw-bold">Contact</h2>
    </div>
    <div className="row justify-content-center">
      <div className="col-md-6">
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Nama</label>
            <input 
              type="text" 
              className="form-control" 
              id="name" 
              placeholder="Masukkan nama kamu" 
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input 
              type="email" 
              className="form-control" 
              id="email" 
              placeholder="nama@email.com" 
            />
          </div>
          <div className="mb-3">
            <label htmlFor="message" className="form-label">Pesan</label>
            <textarea 
              className="form-control" 
              id="message" 
              rows="4" 
              placeholder="Tulis pesan kamu di sini">
            </textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="btn btn-primary">Kirim Pesan</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</section>
    </>
  )
}

export default Contact