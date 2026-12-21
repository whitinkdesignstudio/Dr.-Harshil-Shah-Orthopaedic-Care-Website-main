import React from 'react';
import MedicalServiceTemplate from '../components/MedicalServiceTemplate';
import { CLUSTER_PAGES } from '../data/clusterPagesData';

export default function ClusterPage({ routeKey }) {
  const data = CLUSTER_PAGES[routeKey];
  if (!data) return null;
  return <MedicalServiceTemplate {...data} />;
}
