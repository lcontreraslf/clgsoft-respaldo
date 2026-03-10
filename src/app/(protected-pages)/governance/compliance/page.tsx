'use client'

import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import Tag from '@/components/ui/Tag'
import Checkbox from '@/components/ui/Checkbox'

const complianceItems = [
    { name: 'Certificación ISO 27001', status: 'En Progreso', progress: 65 },
    { name: 'Auditoría Anual de Privacidad', status: 'Completado', progress: 100 },
    { name: 'Revisión de SLA de Proveedores', status: 'Pendiente', progress: 0 },
    { name: 'Cumplimiento Normativo Local', status: 'Completado', progress: 100 },
]

export default function CompliancePage() {
    return (
        <Container>
            <div className="mb-6">
                <h3>Panel de Compliance</h3>
                <p>Seguimiento del cumplimiento normativo y certificaciones clave.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AdaptiveCard>
                    <h4 className="mb-4">Estado de Requisitos</h4>
                    <div className="flex flex-col gap-4">
                        {complianceItems.map((item) => (
                            <div key={item.name} className="flex items-center justify-between p-3 border rounded-lg dark:border-gray-700">
                                <div className="flex items-center gap-3">
                                    <Checkbox checked={item.status === 'Completado'} readOnly />
                                    <span className="font-medium">{item.name}</span>
                                </div>
                                <Tag className={
                                    item.status === 'Completado' ? 'bg-emerald-100 text-emerald-800' : 
                                    item.status === 'En Progreso' ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-800'
                                }>
                                    {item.status}
                                </Tag>
                            </div>
                        ))}
                    </div>
                </AdaptiveCard>
                
                <AdaptiveCard>
                    <h4 className="mb-4">Resumen de Cumplimiento</h4>
                    <div className="flex flex-col gap-6">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-sm font-semibold">Total completado</span>
                                <span className="text-sm font-bold">75%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-500">
                            La organización se encuentra actualmente en un alto nivel de cumplimiento. 
                            Faltan revisiones de proveedores externos para alcanzar el 100% de este trimestre.
                        </p>
                    </div>
                </AdaptiveCard>
            </div>
        </Container>
    )
}
