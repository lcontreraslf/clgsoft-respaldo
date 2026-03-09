import Container from '@/components/shared/Container'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import Tag from '@/components/ui/Tag'

const skills = [
    { name: 'React', level: 'Experto', category: 'Frontend' },
    { name: 'Node.js', level: 'Avanzado', category: 'Backend' },
    { name: 'TypeScript', level: 'Experto', category: 'Lenguajes' },
    { name: 'UI/UX Design', level: 'Intermedio', category: 'Diseño' },
    { name: 'Project Management', level: 'Avanzado', category: 'Gestión' },
    { name: 'Python', level: 'Intermedio', category: 'Data Science' },
]

export default function Page() {
    return (
        <Container>
            <div className="mb-6">
                <h3>Matriz de Habilidades</h3>
                <p>Visualización del talento y competencias clave del equipo.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.map((skill) => (
                    <AdaptiveCard key={skill.name} className="flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                            <h5 className="font-bold">{skill.name}</h5>
                            <Tag className="bg-blue-100 text-blue-800 border-none">{skill.category}</Tag>
                        </div>
                        <div className="mt-2">
                            <span className="text-sm text-gray-500">Nivel de dominio:</span>
                            <span className="ml-2 font-semibold text-sm">{skill.level}</span>
                        </div>
                    </AdaptiveCard>
                ))}
            </div>
        </Container>
    )
}
