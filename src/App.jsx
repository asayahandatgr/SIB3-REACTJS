function App() {

  return (
    <>
    {/* Header */}
      <div className="container" id="home">
    <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
      <a href="/" className="d-flex align-items-center col-md-3 mb-2 mb-md-0 text-dark text-decoration-none">
        <i className="fa-solid fa-leaf fa-2xl" style={{color: "blue"}}></i>
        <span className="ms-2 fs-4">Leafnature</span>
      </a>

      <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
        <li><a href="#home" className="nav-link px-2">Home</a></li>
        <li><a href="#product" className="nav-link px-2 ">Product</a></li>
        <li><a href="#team" className="nav-link px-2 ">Team</a></li>
        <li><a href="#contact" className="nav-link px-2 ">Contact</a></li>
      </ul>

      <div className="col-md-3 text-end">
        <button type="button" className="btn btn-outline-primary me-2">Login</button>
        <button type="button" className="btn btn-primary">Register</button>
      </div>
    </header>
  </div>

  {/* Hero */}
    <div className="container my-5">
    <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
      <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
        <h1 className="display-4 fw-bold lh-1">Leafnature – Style That Grows With You</h1>
        <p className="lead">Kami percaya fashion bukan cuma soal gaya, tapi juga tentang keseimbangan dengan alam. Leafnature menghadirkan streetwear minimalis berbahan ramah lingkungan, nyaman dipakai sehari-hari, dan tetap kece buat semua skena.</p>
        <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
          <button type="button" className="btn btn-primary btn-lg px-4 me-md-2 fw-bold">Shop Now</button>
          <button type="button" className="btn btn-outline-secondary btn-lg px-4">Learn More</button>
        </div>
      </div>
      <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
          <img className="rounded-lg-3" src="https://picsum.photos/400/300" alt="" width="720" />
      </div>
    </div>
  </div>

  {/* Product List */}
   <section className="py-5 text-center container" id="product">
    <div className="row py-lg-5">
      <div className="col-lg-6 col-md-8 mx-auto">
        <h1 className="fw-light">Product List</h1>
      </div>
    </div>
  </section>

  <div className="album py-5 bg-light">
    <div className="container">

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
        <div className="col">
          <div className="card shadow-sm">
<img 
  src="https://picsum.photos/600/225" 
  className="card-img-top" 
  alt="Thumbnail" 
/>


            <div className="card-body">
              <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                </div>
                <small className="text-muted">9 mins</small>
              </div>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card shadow-sm">
<img 
  src="https://picsum.photos/600/225" 
  className="card-img-top" 
  alt="Thumbnail" 
/>


            <div className="card-body">
              <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                </div>
                <small className="text-muted">9 mins</small>
              </div>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card shadow-sm">
<img 
  src="https://picsum.photos/600/225" 
  className="card-img-top" 
  alt="Thumbnail" 
/>


            <div className="card-body">
              <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                </div>
                <small className="text-muted">9 mins</small>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm">
<img 
  src="https://picsum.photos/600/225" 
  className="card-img-top" 
  alt="Thumbnail" 
/>


            <div className="card-body">
              <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                </div>
                <small className="text-muted">9 mins</small>
              </div>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card shadow-sm">
<img 
  src="https://picsum.photos/600/225" 
  className="card-img-top" 
  alt="Thumbnail" 
/>


            <div className="card-body">
              <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                </div>
                <small className="text-muted">9 mins</small>
              </div>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card shadow-sm">
<img 
  src="https://picsum.photos/600/225" 
  className="card-img-top" 
  alt="Thumbnail" 
/>


            <div className="card-body">
              <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                </div>
                <small className="text-muted">9 mins</small>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="card shadow-sm">
<img 
  src="https://picsum.photos/600/225" 
  className="card-img-top" 
  alt="Thumbnail" 
/>


            <div className="card-body">
              <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                </div>
                <small className="text-muted">9 mins</small>
              </div>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card shadow-sm">
<img 
  src="https://picsum.photos/600/225" 
  className="card-img-top" 
  alt="Thumbnail" 
/>


            <div className="card-body">
              <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                </div>
                <small className="text-muted">9 mins</small>
              </div>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card shadow-sm">
<img 
  src="https://picsum.photos/600/225" 
  className="card-img-top" 
  alt="Thumbnail" 
/>


            <div className="card-body">
              <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
              <div className="d-flex justify-content-between align-items-center">
                <div className="btn-group">
                  <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                  <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                </div>
                <small className="text-muted">9 mins</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Team */}
  <section id="team" className="py-5 bg-light">
  <div className="container">
    <div className="text-center mb-5">
      <h2 className="fw-bold">Our Team</h2>
      <p className="text-muted">Kenalan sama orang-orang keren dibalik Leafnature</p>
    </div>
    <div className="row">
      <div className="col-md-4 mb-4">
        <div className="card shadow-sm border-0 h-100 text-center">
          <img src="https://picsum.photos/300/300?random=1" className="card-img-top rounded-circle mx-auto mt-3" alt="Team Member" style={{ width: "150px", height: "150px", objectFit: "cover" }} />
          <div className="card-body">
            <h5 className="card-title mb-0">Tegar Asayahanda Firdaus</h5>
            <p className="text-muted">Founder & CEO</p>
            <p className="card-text">Visioner yang percaya kalau alam bisa jadi inspirasi gaya hidup sehat dan estetik.</p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-4">
        <div className="card shadow-sm border-0 h-100 text-center">
          <img src="https://picsum.photos/300/300?random=2" className="card-img-top rounded-circle mx-auto mt-3" alt="Team Member" style={{ width: "150px", height: "150px", objectFit: "cover" }} />
          <div className="card-body">
            <h5 className="card-title mb-0">Perdi Satriama</h5>
            <p className="text-muted">Designer</p>
            <p className="card-text">Tukang gambar produk dan konsep visual biar brand makin kece di mata anak muda.</p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-4">
        <div className="card shadow-sm border-0 h-100 text-center">
          <img src="https://picsum.photos/300/300?random=3" className="card-img-top rounded-circle mx-auto mt-3" alt="Team Member" style={{ width: "150px", height: "150px", objectFit: "cover" }} />
          <div className="card-body">
            <h5 className="card-title mb-0">Rafli Putra</h5>
            <p className="text-muted">Marketing</p>
            <p className="card-text">Jago bikin campaign yang relate sama Gen Z, biar LeafNature gak keliatan kaku.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Contact */}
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




{/* Footer */}
<div class="container">
  <footer class="py-3 my-4">
    <ul class="nav justify-content-center border-bottom pb-3 mb-3">
      <li class="nav-item"><a href="#home" class="nav-link px-2 text-muted">Home</a></li>
      <li class="nav-item"><a href="#product" class="nav-link px-2 text-muted">Product</a></li>
      <li class="nav-item"><a href="#team" class="nav-link px-2 text-muted">Team</a></li>
      <li class="nav-item"><a href="#contact" class="nav-link px-2 text-muted">Contact</a></li>
    </ul>
    <p class="text-center text-muted">&copy; 2025 Leafnature, Inc</p>
  </footer>
</div>
    </>
  )
}

export default App
