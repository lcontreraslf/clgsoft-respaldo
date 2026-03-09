import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import Button from '@/components/ui/Button'
import { HiOutlineDocumentText } from 'react-icons/hi'

const policies = [
    {
        title: 'Política de Seguridad de la Información',
        description: 'Lineamientos generales sobre el manejo de datos y seguridad física.',
        version: 'v2.1',
        lastUpdate: '2024-01-15',
    },
    {
        title: 'Código de Conducta',
        description: 'Estándares éticos y profesionales para todos los colaboradores.',
        version: 'v1.0',
        lastUpdate: '2023-05-20',
    },
    {
        title: 'Privacidad y Protección de Datos (GDPR)',
        description: 'Manejo de información personal y cumplimiento de regulaciones.',
        version: 'v3.0',
        lastUpdate: '2024-02-01',
    },
]

export default function PoliciesPage() {
    return (
        <Container>
            <div className="mb-6">
                <h3>Políticas de la Organización</h3>
                <p>Repasé y gestione los documentos normativos de la empresa.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {policies.map((policy) => (
                    <AdaptiveCard key={policy.title} className="flex flex-col h-full">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="text-3xl text-primary">
                                <HiOutlineDocumentText />
                            </div>
                            <div>
                                <h5 className="font-bold">{policy.title}</h5>
                                <span className="text-xs text-gray-500">Versión: {policy.version}</span>
                            </div>
                        </div>
                        <p className="text-sm mb-6 flex-grow">{policy.description}</p>
                        <div className="flex items-center justify-between mt-auto">
                            <span className="text-xs text-gray-400">Actualizado: {policy.lastUpdate}</span>
                            <Button size="sm" variant="plain">Ver Documento</Button>
                        </div>
                    </AdaptiveCard>
                ))}
            </div>
        </Container>
    )
}
