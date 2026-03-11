'use client'

import { useState } from 'react'
import { FormItem, Form } from '@/components/ui/Form'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import Select from '@/components/ui/Select'
import Avatar from '@/components/ui/Avatar'
import Upload from '@/components/ui/Upload'
import hooks from '@/components/ui/hooks'
import RichTextEditor from '@/components/shared/RichTextEditor'
import DatePicker from '@/components/ui/DatePicker'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { components } from 'react-select'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import type { MultiValueGenericProps, OptionProps } from 'react-select'
import { HiOutlineCloudUpload } from 'react-icons/hi'

const { DatePickerRange } = DatePicker

import { 
    projectCreateFormSchema, 
    type ProjectCreateFormSchema as FormSchema,
    type MemberOption as MemberListOption 
} from '@/modules/workspace/contracts/workspace.contract'

const { MultiValueLabel } = components
const { useUniqueId } = hooks

const CustomSelectOption = ({
    innerProps,
    label,
    data,
    isSelected,
}: OptionProps<MemberListOption>) => {
    return (
        <div
            className={`flex items-center justify-between p-2 sticky ${
                isSelected
                    ? 'bg-gray-100 dark:bg-gray-500'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-600'
            }`}
            {...innerProps}
        >
            <div className="flex items-center gap-2">
                <Avatar shape="circle" size={20} src={data.img} />
                <span className="font-semibold heading-text text-sm">{label}</span>
            </div>
        </div>
    )
}

const CustomControlMulti = ({ children, ...props }: MultiValueGenericProps) => {
    const data = props.data as MemberListOption
    const { img } = data

    return (
        <MultiValueLabel {...props}>
            <div className="inline-flex items-center">
                <Avatar
                    className="mr-2 rtl:ml-2"
                    shape="circle"
                    size={15}
                    src={img}
                />
                {children}
            </div>
        </MultiValueLabel>
    )
}

import { createProject } from '@/server/actions/workspace/createProject'
import { useRouter } from 'next/navigation'

const ProjectCreateForm = () => {
    const newId = useUniqueId()
    const [isSubmiting, setSubmiting] = useState(false)
    const router = useRouter()

    // Mock members for now as in the template
    const memberList: MemberListOption[] = [
        { value: '1', label: 'Eileen Horton', img: '/img/avatars/thumb-1.jpg' },
        { value: '2', label: 'Terrance Moreno', img: '/img/avatars/thumb-2.jpg' },
        { value: '3', label: 'Ron Coleman', img: '/img/avatars/thumb-3.jpg' },
        { value: '4', label: 'Lloyd Edwards', img: '/img/avatars/thumb-4.jpg' },
    ]

    const clientList = [
        { value: 'client1', label: 'Cliente Alpha' },
        { value: 'client2', label: 'Cliente Beta' },
        { value: 'client3', label: 'Cliente Gamma' },
    ]

    const {
        handleSubmit,
        formState: { errors },
        control,
        reset,
    } = useForm<FormSchema>({
        defaultValues: {
            title: '',
            description: '',
            client: '',
            company: '',
            deadlines: [new Date(), new Date()],
            assignees: [],
            attachments: [],
        },
        resolver: zodResolver(projectCreateFormSchema),
    })

    const onSubmit = async (formValue: FormSchema) => {
        setSubmiting(true)
        
        try {
            const result = await createProject(formValue)
            
            if (result.success) {
                toast.push(
                    <Notification title="Proyecto Creado" type="success">
                        El proyecto "{formValue.title}" ha sido registrado exitosamente.
                    </Notification>
                )
                setSubmiting(false)
                reset()
                router.push('/workspace/projects/project-list')
            } else {
                toast.push(
                    <Notification title="Error" type="danger">
                        {result.error}
                    </Notification>
                )
                setSubmiting(false)
            }
        } catch (error) {
            toast.push(
                <Notification title="Error de Validación" type="danger">
                    Error al procesar el formulario
                </Notification>
            )
            setSubmiting(false)
        }
    }

    return (
        <Form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormItem
                            label="Nombre del Proyecto"
                            invalid={Boolean(errors.title)}
                            errorMessage={errors.title?.message}
                        >
                            <Controller
                                name="title"
                                control={control}
                                render={({ field }) => (
                                    <Input 
                                        placeholder="Eje: Rediseño Dashboard" 
                                        type="text" 
                                        autoComplete="off" 
                                        {...field} 
                                    />
                                )}
                            />
                        </FormItem>

                        <FormItem
                            label="Plazos (Inicio - Fin)"
                            invalid={Boolean(errors.deadlines)}
                            errorMessage={errors.deadlines?.message as string}
                        >
                            <Controller
                                name="deadlines"
                                control={control}
                                render={({ field }) => (
                                    <DatePickerRange
                                        placeholder="Seleccionar rango"
                                        value={field.value as [Date | null, Date | null]}
                                        onChange={field.onChange}
                                    />
                                )}
                            />
                        </FormItem>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormItem
                            label="Cliente"
                            invalid={Boolean(errors.client)}
                            errorMessage={errors.client?.message}
                        >
                            <Controller
                                name="client"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        options={clientList}
                                        value={clientList.find(c => c.value === field.value)}
                                        onChange={(option) => field.onChange(option?.value)}
                                        placeholder="Seleccionar cliente..."
                                    />
                                )}
                            />
                        </FormItem>

                        <FormItem
                            label="Empresa / Organización"
                            invalid={Boolean(errors.company)}
                            errorMessage={errors.company?.message}
                        >
                            <Controller
                                name="company"
                                control={control}
                                render={({ field }) => (
                                    <Input 
                                        placeholder="Eje: Tech Solutions S.A." 
                                        type="text" 
                                        autoComplete="off" 
                                        {...field} 
                                    />
                                )}
                            />
                        </FormItem>
                    </div>

                    <FormItem
                        label="Descripción Detallada"
                        invalid={Boolean(errors.description)}
                        errorMessage={errors.description?.message}
                    >
                        <Controller
                            name="description"
                            control={control}
                            render={({ field }) => (
                                <RichTextEditor 
                                    content={field.value}
                                    onChange={(content) => field.onChange(content.html)}
                                />
                            )}
                        />
                    </FormItem>

                    <FormItem label="Documentos y Archivos Adjuntos">
                        <Controller
                            name="attachments"
                            control={control}
                            render={({ field }) => (
                                <Upload
                                    draggable
                                    multiple
                                    onChange={(files) => field.onChange(files)}
                                >
                                    <div className="my-8 text-center">
                                        <div className="text-6xl mb-4 flex justify-center">
                                            <HiOutlineCloudUpload />
                                        </div>
                                        <p className="font-semibold text-sm">
                                            Arrastra tus archivos aquí o haz clic para subir
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Soporta Imágenes, PDF, ZIP y Documentos
                                        </p>
                                    </div>
                                </Upload>
                            )}
                        />
                    </FormItem>
                </div>

                <div className="space-y-6">
                    <FormItem
                        label="Asignar Miembros"
                        invalid={Boolean(errors.assignees)}
                        errorMessage={errors.assignees?.message}
                    >
                        <Controller
                            name="assignees"
                            control={control}
                            render={({ field }) => (
                                <Select<MemberListOption, true>
                                    isMulti
                                    placeholder="Seleccionar miembros..."
                                    components={{
                                        Option: CustomSelectOption,
                                        MultiValueLabel: CustomControlMulti,
                                    }}
                                    value={field.value}
                                    options={memberList}
                                    onChange={field.onChange}
                                />
                            )}
                        />
                    </FormItem>

                    <div className="pt-6 border-t border-gray-200 dark:border-gray-600">
                        <Button 
                            block 
                            variant="solid" 
                            type="submit" 
                            loading={isSubmiting}
                        >
                            Registrar Proyecto
                        </Button>
                    </div>
                </div>
            </div>
        </Form>
    )
}

export default ProjectCreateForm
