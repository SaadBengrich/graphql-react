import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const TransactionForm = ({ compteId }) => {
  const [selectedCompteId, setSelectedCompteId] = useState(compteId || '');
  const [montant, setMontant] = useState('');
  const [type, setType] = useState('DEPOT');
  const [message, setMessage] = useState('');

  // Récupérer la liste des comptes pour le sélecteur
  const { data: comptesData } = useQuery(GET_ALL_COMPTES);

  const [addTransaction, { loading }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [{ query: GET_ALL_COMPTES }],
    onCompleted: () => {
      setMessage('Transaction ajoutée avec succès !');
      setTimeout(() => setMessage(''), 3000);
      setMontant('');
    },
    onError: (error) => {
      setMessage(`Erreur : ${error.message}`);
      setTimeout(() => setMessage(''), 5000);
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedCompteId) {
      setMessage('Erreur : Veuillez sélectionner un compte');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    try {
      await addTransaction({
        variables: {
          transactionRequest: {
            compteId: selectedCompteId,
            montant: parseFloat(montant),
            type: type,
            date: new Date().toISOString(),
          },
        },
      });
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la transaction :', error);
    }
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-lg">
      <h3 className="text-xl font-bold mb-4 text-gray-800">
        Ajouter une Transaction
      </h3>

      {message && (
        <div
          className={`mb-4 p-3 rounded ${
            message.includes('Erreur')
              ? 'bg-red-100 text-red-700 border border-red-400'
              : 'bg-green-100 text-green-700 border border-green-400'
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!compteId && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Compte :
            </label>
            <select
              value={selectedCompteId}
              onChange={(e) => setSelectedCompteId(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Sélectionnez un compte</option>
              {comptesData?.allComptes?.map((compte) => (
                <option key={compte.id} value={compte.id}>
                  Compte #{compte.id} - {compte.type} ({compte.solde}€)
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Montant :
          </label>
          <input
            type="number"
            step="0.01"
            value={montant}
            onChange={(e) => setMontant(e.target.value)}
            required
            placeholder="Entrez le montant"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type de Transaction :
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="DEPOT">Dépôt</option>
            <option value="RETRAIT">Retrait</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Ajout en cours...' : 'Ajouter'}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;

