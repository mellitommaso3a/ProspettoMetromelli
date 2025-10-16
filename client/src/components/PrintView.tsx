import { type ProspettoResult } from "@shared/schema";

interface PrintViewProps {
  result: ProspettoResult;
}

export function PrintView({ result }: PrintViewProps) {
  return (
    <div className="hidden print:block print:p-8">
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-content, .print-content * {
            visibility: visible;
          }
          .print-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          @page {
            margin: 2cm;
          }
        }
      `}</style>
      
      <div className="print-content">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">ProspettoMetro</h1>
          <h2 className="text-xl text-gray-600">Prospetto Ore Preventivate</h2>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Professore</h3>
          <p className="text-xl">{result.nomeProf}</p>
          {result.studentiDsa > 0 && (
            <p className="text-sm text-gray-600 mt-2">Studenti con DSA: {result.studentiDsa}</p>
          )}
        </div>

        <table className="w-full border-collapse mb-6">
          <thead>
            <tr className="border-b-2 border-gray-800">
              <th className="text-left py-3 px-2">Tipologia</th>
              <th className="text-center py-3 px-2">Numero Classi</th>
              <th className="text-center py-3 px-2">Moltiplicatore</th>
              <th className="text-right py-3 px-2">Ore</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-3 px-2">Classi Standard</td>
              <td className="text-center py-3 px-2">{result.classiStandard}</td>
              <td className="text-center py-3 px-2">× 5</td>
              <td className="text-right py-3 px-2">{result.oreStandard}</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 px-2">Classi Prime</td>
              <td className="text-center py-3 px-2">{result.classiPrime}</td>
              <td className="text-center py-3 px-2">× 1</td>
              <td className="text-right py-3 px-2">{result.orePrime}</td>
            </tr>
            <tr className="border-b">
              <td className="py-3 px-2">Classi Quinte</td>
              <td className="text-center py-3 px-2">{result.classiQuinte}</td>
              <td className="text-center py-3 px-2">× 1</td>
              <td className="text-right py-3 px-2">{result.oreQuinte}</td>
            </tr>
            <tr className="border-t-2 border-gray-800 bg-gray-100">
              <td className="py-3 px-2 font-bold" colSpan={3}>TOTALE ORE PREVENTIVATE</td>
              <td className="text-right py-3 px-2 font-bold text-xl">{result.oreTotali}</td>
            </tr>
          </tbody>
        </table>

        <div className="text-sm text-gray-500 mt-8">
          <p>Data generazione: {new Date().toLocaleDateString('it-IT')}</p>
          <p>Formula: (Classi Standard × 5) + (Classi Prime × 1) + (Classi Quinte × 1)</p>
        </div>
      </div>
    </div>
  );
}
