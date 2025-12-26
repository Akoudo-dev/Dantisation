


export default function BookOnline({ open, setOpen }) {
 

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* === Panneau latéral === */}
        <aside
      className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 
                   transform transition-transform duration-300 ease-in-out
                   ${open ? "translate-x-0" : "translate-x-full"}`}
      >
       

        {/* Contenu */}
        <div className="p-6 space-y-6 overflow-y-auto h-[calc(100%-4rem)]">
          {/* Section Consultations */}
          <section>
            <h3 className="text-lg font-medium text-blue-600 mb-2">
              Consultations
            </h3>
            <p className="text-gray-600 text-sm">
              Examens bucco-dentaires, bilans complets et suivi régulier pour
              prévenir les problèmes dentaires.
            </p>
          </section>

          {/* Section Soins */}
          <section>
            <h3 className="text-lg font-medium text-blue-600 mb-2">
              Soins dentaires
            </h3>
            <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
              <li>Détartrage et soins des caries</li>
              <li>Traitements endodontiques (dévitalisation)</li>
              <li>
                Prothèses et soins esthétiques (couronnes, facettes,
                blanchiment)
              </li>
            </ul>
          </section>

          {/* Section Imagerie */}
          <section>
            <h3 className="text-lg font-medium text-blue-600 mb-2">
              Imagerie dentaire
            </h3>
            <p className="text-gray-600 text-sm">
              Radiographies panoramiques et 3D pour un diagnostic précis et une
              planification optimale.
            </p>
          </section>

          {/* Section Spécialités */}
          <section>
            <h3 className="text-lg font-medium text-blue-600 mb-2">
              Spécialités
            </h3>
            <p className="text-gray-600 text-sm">
              Orthodontie, implantologie, parodontologie et soins pédiatriques
              adaptés à chaque patient.
            </p>
          </section>

          {/* Section Équipe */}
          <section>
            <h3 className="text-lg font-medium text-blue-600 mb-2">Équipe</h3>
            <p className="text-gray-600 text-sm">
              Une équipe qualifiée de chirurgiens-dentistes et d’assistants
              expérimentés, engagés pour votre santé bucco-dentaire.
            </p>
          </section>

          {/* CTA */}
          <div className="pt-4 border-t">
            <button
              className="w-full bg-blue-600 text-white py-2 rounded-lg 
                         hover:bg-blue-700 transition"
            >
              Prendre rendez-vous
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
