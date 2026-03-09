import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import ProjectCreateForm from './_components/ProjectCreateForm'

export default function ProjectCreatePage() {
    return (
        <Container>
            <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                    <h3 className="font-bold">Crear Nuevo Proyecto</h3>
                    <p className="text-gray-500">
                        Registra un nuevo proyecto con documentación técnica, miembros y archivos adjuntos.
                    </p>
                </div>
                <AdaptiveCard className="mt-4">
                    <ProjectCreateForm />
                </AdaptiveCard>
            </div>
        </Container>
    )
}
