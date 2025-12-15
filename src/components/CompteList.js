import React from "react";
import { useQuery } from "@apollo/client";
import { GET_ALL_COMPTES } from "../graphql/queries";

const CompteList = () => {
  const { loading, error, data } = useQuery(GET_ALL_COMPTES);

  if (loading) return <p className="text-center py-4">Chargement...</p>;
  if (error) return <p className="text-center py-4 text-red-600">Erreur : {error.message}</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Liste des Comptes</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.allComptes.map((compte) => (
          <div key={compte.id} className="bg-white shadow-md rounded-lg p-4 border-l-4 border-blue-500">
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-semibold">ID:</span> {compte.id}
            </p>
            <p className="text-2xl font-bold text-green-600 mb-2">
              {compte.solde}€
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-semibold">Date de création:</span>{" "}
              {new Date(compte.dateCreation).toLocaleDateString('fr-FR')}
            </p>
            <p className="text-sm">
              <span className="inline-block px-3 py-1 rounded-full text-white text-xs font-semibold"
                    style={{backgroundColor: compte.type === 'COURANT' ? '#3B82F6' : '#10B981'}}>
                {compte.type}
              </span>
            </p>
          </div>
        ))}
      </div>
      {data.allComptes.length === 0 && (
        <p className="text-center text-gray-500 py-8">Aucun compte disponible</p>
      )}
    </div>
  );
};

export default CompteList;

