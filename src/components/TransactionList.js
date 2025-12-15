import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_COMPTES } from '../graphql/queries';

const TransactionList = ({ transactions, compteId }) => {
  // Si pas de transactions passées en props, récupérer toutes les transactions
  const { loading, error, data } = useQuery(GET_ALL_COMPTES);

  // Si transactions sont passées directement en props
  if (transactions) {
    if (transactions.length === 0) {
      return (
        <div className="p-6 bg-white shadow-md rounded-lg">
          <h3 className="text-xl font-bold mb-4 text-gray-800">
            Historique des Transactions
          </h3>
          <p className="text-gray-500 text-center py-4">
            Aucune transaction disponible
          </p>
        </div>
      );
    }

    return (
      <div className="p-6 bg-white shadow-md rounded-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-800">
          Historique des Transactions
        </h3>
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className={`p-4 rounded-lg border-l-4 ${
                transaction.type === 'DEPOT'
                  ? 'border-green-500 bg-green-50'
                  : 'border-red-500 bg-red-50'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-800">
                    {transaction.type === 'DEPOT' ? '+ ' : '- '}
                    {transaction.montant?.toFixed(2) || '0.00'}€
                  </p>
                  <p className="text-sm text-gray-600">
                    {transaction.date
                      ? new Date(transaction.date).toLocaleDateString('fr-FR')
                      : 'Date inconnue'}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    transaction.type === 'DEPOT'
                      ? 'bg-green-200 text-green-800'
                      : 'bg-red-200 text-red-800'
                  }`}
                >
                  {transaction.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Récupérer toutes les transactions de tous les comptes
  if (loading) {
    return (
      <div className="p-6 bg-white shadow-md rounded-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-800">
          Historique des Transactions
        </h3>
        <p className="text-center py-4 text-gray-600">Chargement...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-white shadow-md rounded-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-800">
          Historique des Transactions
        </h3>
        <p className="text-center py-4 text-red-600">
          Erreur : {error.message}
        </p>
      </div>
    );
  }

  // Récupérer toutes les transactions de tous les comptes
  const allTransactions = [];
  data?.allComptes?.forEach((compte) => {
    if (compte.transactions) {
      compte.transactions.forEach((transaction) => {
        allTransactions.push({
          ...transaction,
          compteId: compte.id,
          compteType: compte.type,
        });
      });
    }
  });

  // Trier par date (plus récent en premier)
  allTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (allTransactions.length === 0) {
    return (
      <div className="p-6 bg-white shadow-md rounded-lg">
        <h3 className="text-xl font-bold mb-4 text-gray-800">
          Historique des Transactions
        </h3>
        <p className="text-gray-500 text-center py-4">
          Aucune transaction disponible
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white shadow-md rounded-lg">
      <h3 className="text-xl font-bold mb-4 text-gray-800">
        Historique des Transactions
      </h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {allTransactions.map((transaction) => (
          <div
            key={`${transaction.compteId}-${transaction.id}`}
            className={`p-4 rounded-lg border-l-4 ${
              transaction.type === 'DEPOT'
                ? 'border-green-500 bg-green-50'
                : 'border-red-500 bg-red-50'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-gray-800">
                  {transaction.type === 'DEPOT' ? '+ ' : '- '}
                  {transaction.montant?.toFixed(2) || '0.00'}€
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Compte #{transaction.compteId} ({transaction.compteType})
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {transaction.date
                    ? new Date(transaction.date).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : 'Date inconnue'}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  transaction.type === 'DEPOT'
                    ? 'bg-green-200 text-green-800'
                    : 'bg-red-200 text-red-800'
                }`}
              >
                {transaction.type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;

