
const Team = () => {
  return (
    <>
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
    </>
  )
}

export default Team