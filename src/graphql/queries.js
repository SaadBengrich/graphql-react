import { gql } from '@apollo/client';

// Requête pour récupérer tous les comptes
export const GET_ALL_COMPTES = gql`
  query GetAllComptes {
    allComptes {
      id
      solde
      dateCreation
      type
      transactions {
        id
        montant
        date
        type
      }
    }
  }
`;

// Requête pour récupérer un compte par ID
export const GET_COMPTE_BY_ID = gql`
  query GetCompteById($id: ID!) {
    compteById(id: $id) {
      id
      solde
      dateCreation
      type
      transactions {
        id
        montant
        date
        type
      }
    }
  }
`;

// Requête pour calculer le solde total (statistiques)
export const GET_TOTAL_SOLDE = gql`
  query GetTotalSolde {
    totalSolde {
      count
      sum
      average
    }
  }
`;

// Requête pour récupérer les statistiques des transactions
export const GET_TRANSACTION_STATS = gql`
  query GetTransactionStats {
    transactionStats {
      count
      sumDepots
      sumRetraits
    }
  }
`;

