import Container from '@/components/shared/Container'
import Upload from '@/components/ui/Upload'
import { HiOutlineCloudUpload } from 'react-icons/hi'
import AdaptiveCard from '@/components/shared/AdaptiveCard'

const mockAssets = [
    { name: 'Logo_Horizontal.png', size: '1.2MB', type: 'Imagen' },
    { name: 'Branding_Guide_2026.pdf', size: '4.5MB', type: 'Documento' },
    { name: 'Social_Media_Pack.zip', size: '15.8MB', type: 'Archivo' },
]

export default function Page() {
    return (
        <Container>
            <div className="mb-6">
                <h3>Recursos Creativos (Assets)</h3>
                <p>Repositorio central de materiales para campañas y marca.</p>
            </div>
            
            <AdaptiveCard className="mb-6">
                <Upload draggable>
                    <div className="my-8 text-center">
                        <div className="text-6xl mb-4 flex justify-center">
                            <HiOutlineCloudUpload />
                        </div>
                        <p className="font-semibold text-sm">Cargar nuevos recursos</p>
                        <p className="text-xs text-gray-500">Arrastra archivos aquí</p>
                    </div>
                </Upload>
            </AdaptiveCard>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {mockAssets.map((asset) => (
                    <AdaptiveCard key={asset.name}>
                        <div className="flex flex-col gap-1">
                            <span className="font-bold text-sm truncate">{asset.name}</span>
                            <span className="text-xs text-gray-400">{asset.type} • {asset.size}</span>
                        </div>
                    </AdaptiveCard>
                ))}
            </div>
        </Container>
    )
}
