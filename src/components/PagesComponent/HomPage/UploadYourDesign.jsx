import React from 'react'
import { Link } from 'react-router'
import Container from '../../../shared/Container'
import { FeatureCard } from '../../CommonComponents/FeatureCard'
import { Analysis, Carica, Consegna, FileUpload, Preventivo, Prodizune } from '../../SvgContainer/SvgContainer'

const UploadYourDesign = () => {
  return (
    <section className='bg-black lg:py-16 py-4'>
      <Container>
        <h4 className="text-white lg:text-4xl text-2xl font-normal text-center leading-tight">
          Come Funziona: dal File alla Produzione
        </h4>
        <div className="py-8 sm:py-12 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-7">
          <FeatureCard icon={Carica} title="UPLOAD" description="Carica il file in formato STL, STEP. OBL o file 2D" />
          <FeatureCard icon={Analysis} title="ANALISI" description="Verifichiamo il tuo progetto in tempo retail" />
          <FeatureCard icon={Preventivo} title="PREVENTIVO" description="Ricevi un offera chara ed immadiata" />
          <FeatureCard icon={Prodizune} title="PRODUZIONE" description="Stampiamo con precision" />
          <FeatureCard icon={Consegna} title="CONSEGNA" description="Ricevo il tuo progetto in pochi giorni" />
        </div>

        {/* Upload drop-zone */}
        <div
          style={{
            border: "1px solid rgba(255, 255, 255, 0.16)",
            background: "#fff",
            backdropFilter: "blur(5.1px)",
          }}
          className="relative h-auto w-full py-5 px-4 rounded-xl flex items-center justify-center cursor-pointer"
        >
          <Link to={"/new-upload-design"}>
            <div className="flex flex-col gap-y-4 sm:gap-y-5 items-center pointer-events-none">
              <FileUpload />
              <span className="text-[15px] sm:text-sm md:text-xl font-bold leading-[133%] text-black text-center">
                Upload Your Design
              </span>
            </div>
          </Link>
          {/* <input
            type="file"
            className="absolute top-0 left-0 h-full w-full rounded-xl opacity-0 cursor-pointer"
          /> */}
        </div>
      </Container>
      <div id="categorie" className="h-15"></div>

    </section>
  )
}

export default UploadYourDesign