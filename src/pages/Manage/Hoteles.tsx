import { useEffect, useState } from 'react';

import { hotelService } from '../../services/hotelService';

interface Hotel {
    hotel_id: number;
    razon_social: string;
    correo_electronico: string;
    telefono: string;
    direccion_fiscal: string;
    capacidad_maxima: number;
    pais_id: number;
    ciudad_id: number;
    responsabilidad_fiscal_id?: number | null;
    ciiu_id?: number | null;
    regimen_tributario_id?: number | null;
    registro_nacional_turismo?: string | null;
    activo: boolean;
}

interface HotelData {
    razon_social: string;
    correo_electronico: string;
    telefono: string;
    direccion_fiscal: string;
    capacidad_maxima: number;
    pais_id: number;
    ciudad_id: number;
    responsabilidad_fiscal_id?: number | null;
    ciiu_id?: number | null;
    regimen_tributario_id?: number | null;
    registro_nacional_turismo?: string | null;
    activo: boolean;
}

interface Pais {
    pais_id: number;
    nombre: string;
}

interface Ciudad {
    ciudad_id: number;
    nombre: string;
    pais_id: number;
}

interface ForeignData {
  id: number;
  nombre: string;
}

const initialForm: HotelData = {
    razon_social: '',
    correo_electronico: '',
    telefono: '',
    direccion_fiscal: '',
    capacidad_maxima: 0,
    pais_id: 0,
    ciudad_id: 0,
    responsabilidad_fiscal_id: 0,
    ciiu_id: 0,
    regimen_tributario_id: 0,
    registro_nacional_turismo: '',
    activo: true,
};

interface Habitacion {
    habitacion_id: number;
    cantidad: number;
    tipo_id: number;
    acomodacion_id: number;
}

interface HabitacionData {
    habitacion_id: number;
    tipo_id: number;
    acomodacion_id: number;
    cantidad: number;
}

const initialFormHabitacion: HabitacionData = {
    habitacion_id: 0,
    tipo_id: 0,
    acomodacion_id: 0,
    cantidad: 0,
}

interface DataCapacidad {
  show: boolean;
  cantidad_maxima: number;
  mensaje: string;
}

export default function Hoteles() {

  const [hotel, setHotel] = useState<Hotel>();
  const [hoteles, setHoteles] = useState<Hotel[]>([]);
  const [form, setForm] = useState<HotelData>(initialForm);

  const [hotelId, setHotelId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [paises, setPaises] = useState<Pais[]>([]);
  const [ciudades, setCiudades] = useState<Ciudad[]>([]);
  const [loadingPaises, setLoadingPaises] = useState(false);
  const [loadingCiudades, setLoadingCiudades] = useState(false);

  const [responsabilidadesFiscales, setResponsabilidadesFiscales] = useState<ForeignData[]>();
  const [actividadesEconomicas, setActividadesEconomicas] = useState<ForeignData[]>();
  const [regimenesTributarios, setRegimenesTributarios] = useState<ForeignData[]>();

  // Listar hoteles
  const getDataLoad = async () => {

      setLoading(true);
      setError('');

      try {
          // Hoteles
          const dataHoteles = await hotelService.getAll();
          setHoteles(dataHoteles);

          // Paises
          const dataPaises = await hotelService.getPaises();
          setPaises(dataPaises);

          // Responsabilidades Fiscales
          const dataResponsabilidadesFiscales = await hotelService.getResponsabilidadesFiscales();
          setResponsabilidadesFiscales(dataResponsabilidadesFiscales);

          // Actividades Economicas
          const dataActividadesEconomicas = await hotelService.getActividadesEconomicas();
          setActividadesEconomicas(dataActividadesEconomicas);

          // Regimenes Tributarios
          const dataRegimenesTributarios = await hotelService.getRegimenesTributarios();
          setRegimenesTributarios(dataRegimenesTributarios);

      } catch (error) {
          setError('No fue posible cargar los datos');
      } finally {
          setLoading(false);
      }
  };

  const cargarCiudades = async (pais_id: number) => {

    setLoadingCiudades(true);
    setCiudades([]);

    try {

        const data: Ciudad[] = await hotelService.getCiudades(pais_id);

        setCiudades(data);

        // Si solo existe una ciudad, seleccionarla automáticamente
        if (data.length === 1) {

            setForm(prev => ({
                ...prev,
                ciudad_id: data[0].ciudad_id
            }));

        }

    } catch (error) {

        console.error('Error cargando ciudades:', error);

    } finally {

        setLoadingCiudades(false);

    }

  };

  const cargarPaises = async () => {

    try {

      setLoadingPaises(true);
      const data: Pais[] = await hotelService.getPaises();

      setPaises(data);

      // Si solo existe un país, seleccionarlo automáticamente
      if (data.length === 1) {

          setForm(prev => ({
              ...prev,
              pais_id: data[0].pais_id,
              ciudad_id: 0
          }));

          cargarCiudades(data[0].pais_id);

      }

    } catch (error) {
        console.error('Error cargando países:', error);
    } finally {
        setLoadingPaises(false);
    }

  };

  const handlePaisChange = (e: React.ChangeEvent<HTMLSelectElement>) => {

    const pais_id = Number(e.target.value);

    setForm(prev => ({
        ...prev,
        pais_id: pais_id,
        ciudad_id: 0
    }));

    setCiudades([]);

    if (pais_id) 
      cargarCiudades(pais_id);

  };  

  useEffect(() => {
    cargarPaises();
  }, []);

  useEffect(() => {
    getDataLoad();
  }, []);

  // Cambiar valores del formulario de hoteles
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Limpiar formulario
  const resetForm = () => {
      setForm(initialForm);
      setHotelId(null);
      setError('');
  };

  // Editar
  const handleEdit = (hotel: Hotel) => {

    setHotelId(hotel.hotel_id);

    setForm({
        razon_social: hotel.razon_social,
        direccion_fiscal: hotel.direccion_fiscal,
        capacidad_maxima: hotel.capacidad_maxima,
        telefono: hotel.telefono,
        correo_electronico: hotel.correo_electronico,
        pais_id: hotel.pais_id ?? 0,
        ciudad_id: hotel.ciudad_id,
        responsabilidad_fiscal_id: hotel.responsabilidad_fiscal_id,
        ciiu_id: hotel.ciiu_id,
        regimen_tributario_id: hotel.regimen_tributario_id,
        registro_nacional_turismo: hotel.registro_nacional_turismo,
        activo: hotel.activo,
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

  };

  // Guardar
  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    setSaving(true);
    setError('');

    try {

        if (hotelId) {
            await hotelService.update(hotelId, form);
            alert('Hotel actualizado correctamente.');
        } else {
            await hotelService.create(form);
            alert('Hotel creado correctamente.');
        }

        resetForm();
        const dataHoteles = await hotelService.getAll();
        setHoteles(dataHoteles);

    } catch (error: any) {

        setError(
            error.response?.data?.message ??
            'No fue posible guardar el hotel.'
        );

    } finally {
        setSaving(false);
    }

  };

  // Eliminar
  const handleDelete = async (id: number) => {

      if (!confirm('¿Deseas eliminar este hotel?')) return;

      try {

          await hotelService.delete(id);
          const dataHoteles = await hotelService.getAll();
          setHoteles(dataHoteles);

      } catch (error) {
          alert('No fue posible quitar el hotel');
      }
  };

  // Funciones de habitaciones

  const [modalHabitaciones, setModalHabitaciones] = useState(false);
  const [habitaciones, setHabitaciones] = useState<Habitacion[]>([]);
  const [capacidad, setCapacidad] = useState<DataCapacidad>();

  const [formHabitacion, setFormHabitacion] = useState<HabitacionData>(initialFormHabitacion);
  const [tipos, setTipos] = useState<
      Record<number, ForeignData[]>
  >({});
  const [acomodaciones, setAcomodaciones] = useState<
      Record<number, ForeignData[]>
  >({});

  // Cambiar valores del formulario de hoteles
  const handleChangeHabitacion = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {

    // console.log("handleChangeHabitacion->e.target.name", e.target.name+"-"+e.target.value);
    if(e.target.name === 'tipo_id'){
      handleAcomodacionChange(0, e);
    }

    let value = e.target.value;
    // Cantidad maxima permitida
    if(e.target.name === 'cantidad'){

      setCapacidad({ show: false, cantidad_maxima: 0, mensaje: "" });

      // Validar la cantidad de habitaciones que ya existen en el hotel
      let cantidad_habitaciones = 0;
      habitaciones.map(hab => {
        cantidad_habitaciones += hab.cantidad;
      });
      console.log("cantidad_habitaciones", cantidad_habitaciones);
      let cantidad_maxima_total = (hotel?.capacidad_maxima?? 0) - cantidad_habitaciones;

      if(cantidad_maxima_total > 0 && Number(value) > cantidad_maxima_total){

        setCapacidad({ show: true, cantidad_maxima: cantidad_maxima_total, mensaje: "No se puede superar la cantidad de "+cantidad_maxima_total+" habitaciones" });

        value = String(hotel?.capacidad_maxima);
      }
    }

    setFormHabitacion({
      ...formHabitacion,
      [e.target.name]: value
    });

    // console.log("handleAcomodacionChange:acomodaciones",acomodaciones);
    // console.log("handleAcomodacionChange:tipos",tipos);
  };

  const handleAcomodacionChange = async (
    habitacion_id: number,
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
) => {
  console.log("habitacion_id", habitacion_id);
  console.log("habitaciones_current", habitaciones);
  const { name, value } = e.target;
  const tipo_id = Number(value);

    if (habitacion_id > 0) {
        setHabitaciones(prev =>
            prev.map(habitacion =>
                habitacion.habitacion_id === habitacion_id
                    ? {
                        ...habitacion,
                        [name.startsWith("tipo_id") ? "tipo_id" : name]: tipo_id,
                        acomodacion_id: 0
                    }
                    : habitacion
            )
        );
    } else {
        setFormHabitacion(prev => ({
            ...prev,
            tipo_id,
            acomodacion_id: 0
        }));
    }

    // Consultar las acomodaciones del tipo seleccionado
    if (tipo_id > 0) {

        const data = await hotelService.getAcomodacionesPorTipo(tipo_id);
        console.log("data_acomodacion", data);
        if(habitacion_id > 0){
          setHabitaciones(prev =>
              prev.map(habitacion =>
              habitacion.habitacion_id === habitacion_id
                  ? {
                      ...habitacion,
                      [name.startsWith("acomodacion_id") ? "acomodacion_id" : name]: data.id
                  }
                  : habitacion
              )
          );
        }else{
          setAcomodaciones(prev => ({
            ...prev,
            [habitacion_id]: data
          }));
        }

    } else {

        setAcomodaciones(prev => ({
            ...prev,
            [habitacion_id]: []
        }));
    }
};


  const asignarHabitaciones = async (hotel: Hotel) => {
      setModalHabitaciones(true);
      setHotel(hotel);

      // Tipos
      const data_tipos = await hotelService.getTipos();
      setTipos(prev => ({
        ...prev,
        [0]: data_tipos
      }));

      if (data_tipos.tipo_id) {
        const data = await hotelService.getAcomodacionesPorTipo(data_tipos.tipo_id);
        setAcomodaciones(prev => ({
            ...prev,
            [0]: data
        }));
      } else {
        setAcomodaciones(prev => ({
            ...prev,
            [0]: []
        }));
      }

      // Info Habitaciones
      const data_habitaciones = await hotelService.getHabitaciones(hotel.hotel_id);
      setHabitaciones(data_habitaciones);

      setTipos(prev => ({
        ...prev,
        [data_habitaciones.habitacion_id]: data_tipos
      }));
  };

  const procesarHabitacion = async (habitacion_id: number) => {


    console.log("habitacion_id", habitacion_id);
    console.log("hotel_seleccionado", hotel);

    const payload: HabitacionData = {
      ...formHabitacion,
      habitacion_id: habitacion_id,
      tipo_id: formHabitacion.tipo_id,
      acomodacion_id: formHabitacion.acomodacion_id,
      cantidad: formHabitacion.cantidad,
    };

    if(habitacion_id > 0){
      const proceso_habitacion = await hotelService.actualizarHabitacion(habitacion_id, payload);
      console.log("proceso_habitacion", proceso_habitacion);
      setHabitaciones(prev => [
        ...prev,
          proceso_habitacion.data
      ]);
    }else{
      const proceso_habitacion = await hotelService.guardarHabitacion(hotel?.hotel_id ?? 0, formHabitacion);
      console.log("proceso_habitacion", proceso_habitacion);
      payload
    }

    
    
    // alert(`Agregar ${formHabitacion.cantidad} de habitaciones`);

  }

  const onCloseModal = () => setModalHabitaciones(false);

  return (
      <div className="min-h-screen bg-gray-100 p-6">

          <div className="max-w-6xl mx-auto">

              <h1 className="text-2xl font-bold text-gray-800 mb-6">
                  Administración de hoteles
              </h1>

              {/* seccion de formulario de creacion / edicion de hoteles */}
              <div className="bg-white rounded-xl shadow p-6 mb-8">

                  <h2 className="text-lg font-semibold mb-5">
                      {hotelId ? 'Editar hotel' : 'Registrar hotel'}
                  </h2>

                  <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                      <div className='w-full'>
                        <p className='font-thin text-md'>Razon social</p>
                        <input
                          name="razon_social"
                          value={form.razon_social}
                          onChange={handleChange}
                          placeholder="Nombre del hotel"
                          required
                          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className='w-full'>
                        <p className='font-thin text-md'>Dirección Fiscal</p>
                        <input
                            name="direccion_fiscal"
                            value={form.direccion_fiscal}
                            onChange={handleChange}
                            placeholder="Dirección"
                            required
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className='w-full'>
                        <p className='font-thin text-md'>Teléfono</p>
                        <input
                            name="telefono"
                            value={form.telefono}
                            onChange={handleChange}
                            placeholder="Teléfono"
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className='w-full'>
                        <p className='font-thin text-md'>Correo electrónico</p>
                        <input
                            type="email"
                            name="correo_electronico"
                            value={form.correo_electronico}
                            onChange={handleChange}
                            placeholder="Correo electrónico"
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className='w-full'>
                        <p className='font-thin text-md'>Cantidad máxima de habitaciones</p>
                        <input
                            name="capacidad_maxima"
                            type='number'
                            pattern="[0-9]{1,3}"
                            value={form.capacidad_maxima}
                            onChange={handleChange}
                            placeholder="Capacidad maxima de habitaciones"
                            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>

                      <div className='w-full'>
                        <p className='font-thin text-md'>Pais</p>
                        <select
                          name="pais_id"
                          value={form.pais_id}
                          onChange={handlePaisChange}
                          disabled={loadingPaises || paises.length === 0}
                          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                        >
                          <option value="">
                              {loadingPaises ? 'Cargando países...' : 'Seleccione un país'}
                          </option>

                          {paises.map(pais => (
                              <option key={pais.pais_id} value={pais.pais_id}>
                                  {pais.nombre}
                              </option>
                          ))}
                        </select>
                      </div>

                      <div className='w-full'>
                        <p className='font-thin text-md'>Ciudad</p>
                        <select
                          name="ciudad_id"
                          value={form.ciudad_id}
                          onChange={handleChange}
                          disabled={!form.pais_id || loadingCiudades || ciudades.length === 0}
                          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                        >
                          <option value="">
                              {loadingCiudades
                                  ? 'Cargando ciudades...'
                                  : 'Seleccione una ciudad'}
                          </option>

                          {ciudades.map(ciudad => (
                              <option key={ciudad.ciudad_id} value={ciudad.ciudad_id}>
                                  {ciudad.nombre}
                              </option>
                          ))}
                        </select>
                    </div>

                    { form.razon_social.length > 0 && form.correo_electronico.length > 0 
                      && form.direccion_fiscal.length > 0 && form.telefono.length > 0 
                      && form.pais_id > 0 && form.ciudad_id > 0 
                      && (
                        <>
                          <p className='md:col-span-2 my-3 border-b border-gray-300 font-bold'>Datos Tributarios (Opcional)</p>
                          
                          <div className='w-full'>
                            <p className='font-thin text-md'>Responsabilidad Fiscal</p>
                            <select
                              name="responsabilidad_fiscal_id"
                              value={form.responsabilidad_fiscal_id ?? 0}
                              onChange={handleChange}
                              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                            >
                              <option value="0">...</option>
                              {responsabilidadesFiscales?.map(responsabilidadFiscal => (
                                  <option key={responsabilidadFiscal.id} value={responsabilidadFiscal.id}>
                                      {responsabilidadFiscal.nombre}
                                  </option>
                              ))}
                            </select>
                          </div>

                          <div className='w-full'>
                            <p className='font-thin text-md'>Actividad Economica</p>
                            <select
                              name="ciiu_id"
                              value={form.ciiu_id ?? 0}
                              onChange={handleChange}
                              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                            >
                              <option value="0">...</option>
                              {actividadesEconomicas?.map(actividadEconomica => (
                                  <option key={actividadEconomica.id} value={actividadEconomica.id}>
                                      {actividadEconomica.nombre}
                                  </option>
                              ))}
                            </select>
                          </div>

                          <div className='w-full'>
                            <p className='font-thin text-md'>Regimen Tributario</p>
                            <select
                              name="regimen_tributario_id"
                              value={form.regimen_tributario_id ?? 0}
                              onChange={handleChange}
                              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                            >
                              <option value="0">...</option>
                              {regimenesTributarios?.map(regimenTributario => (
                                  <option key={regimenTributario.id} value={regimenTributario.id}>
                                      {regimenTributario.nombre}
                                  </option>
                              ))}
                            </select>
                          </div>

                          <div className='w-full'>
                            <p className='font-thin text-md'>Regitro Nacional de Turismo</p>
                            <input
                              name="registro_nacional_turismo"
                              value={form.registro_nacional_turismo ?? ''}
                              onChange={handleChange}
                              placeholder="Registro nacional de Turismo"
                              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>                            
                          
                        </>
                    )}

                      {error && (
                          <div className="md:col-span-2 bg-red-100 text-red-700 p-3 rounded-lg">
                              {error}
                          </div>
                      )}

                      <div className="md:col-span-2 flex gap-3">

                          <button
                              type="submit"
                              disabled={saving}
                              className="bg-[#4ADEE8] hover:bg-[#40C6CF] disabled:opacity-50 text-white px-6 py-3 rounded-lg"
                          >
                              {saving
                                  ? 'Guardando...'
                                  : hotelId ? 'Actualizar' : 'Registrar'
                              }
                          </button>

                          {hotelId !== null && (
                              <button
                                  type="button"
                                  onClick={resetForm}
                                  className="bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-lg"
                              >
                                  Cancelar
                              </button>
                          )}

                      </div>

                  </form>

              </div>

              {/* seccion de listado de hoteles */}
              <div className="bg-white rounded-xl shadow p-6">

                  <h2 className="text-lg font-semibold mb-5">
                      Hoteles registrados
                  </h2>

                  {loading ? (

                      <div className="flex justify-center p-10">
                          <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
                      </div>

                  ) : hoteles.length === 0 ? (

                      <p className="text-gray-500 text-center py-8">
                          No hay hoteles registrados.
                      </p>

                  ) : (

                      <div className="overflow-x-auto">

                          <table className="w-full text-sm text-left">

                              <thead className="bg-gray-100 text-gray-600">
                                  <tr>
                                      <th className="p-3">Nombre</th>
                                      <th className="p-3">Contacto</th>
                                      <th className="p-3">Capacidad máxima</th>
                                      <th className="p-3">Habitaciones</th>
                                      <th className="p-3 text-center">Acciones</th>
                                  </tr>
                              </thead>

                              <tbody>

                                  {hoteles.map((hotel) => (

                                      <tr key={hotel.hotel_id} className="border-b hover:bg-gray-50">

                                          <td className="p-3 font-medium">
                                              {hotel.razon_social}
                                          </td>

                                          <td className="p-3">
                                              {hotel.direccion_fiscal}
                                              <br />Tel. {hotel.telefono}
                                              <br />{hotel.correo_electronico}
                                          </td>

                                          <td className="p-3">
                                              <span className='py-1 px-2 bg-orange-300 text-white rounded'>{hotel.capacidad_maxima}&nbsp;habitaciones</span>
                                          </td>

                                          <td className='p-3'>
                                            <button
                                                  onClick={() => asignarHabitaciones(hotel)}
                                                  className="text-green-600 font-medium border border-green-600 py-2 px-4"
                                              >
                                                  Detalle
                                              </button>
                                          </td>

                                          <td className="p-3">
                                              <div className="flex flex-column justify-center gap-2">

                                                  <button
                                                      onClick={() => handleEdit(hotel)}
                                                      className="text-blue-600 hover:text-blue-800 font-medium"
                                                  >
                                                      Editar
                                                  </button>

                                                  <button
                                                      onClick={() => handleDelete(hotel.hotel_id)}
                                                      className="text-red-600 hover:text-red-800 font-medium"
                                                  >
                                                      Eliminar
                                                  </button>

                                              </div>
                                          </td>

                                      </tr>

                                  ))}

                              </tbody>

                          </table>

                      </div>

                  )}

              </div>

              {/* seccion modal de configuracion de habitacion por hotel */}
              {modalHabitaciones && hotel !== undefined && hotel !== null && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                  <div className="bg-white w-full max-w-4xl rounded-xl shadow-xl">

                      {/* Encabezado */}
                      <div className="flex justify-between items-center p-5 border-b">
                          <div>
                              <h2 className="text-xl font-semibold">
                                  Habitaciones
                              </h2>
                              <div className="w-full flex items-center justify-end gap-10">
                                <p className="text-sm text-gray-500 uppercase">
                                  {hotel?.razon_social}
                                </p>
                                <span className="text-indigo-600 border px-3 py-3 rounded-lg hover:bg-indigo-700">
                                  Max. Habitaciones <span className='bg-indigo-600 text-white rounded-full p-1'>{hotel.capacidad_maxima}</span>
                                </span>
                              </div>
                          </div>

                          <button
                              onClick={onCloseModal}
                              className="text-gray-500 hover:text-gray-800 text-xl"
                          >
                              &times;
                          </button>
                      </div>

                      <div className="p-5">

                          {loading && (
                              <p className="text-center py-8">Cargando habitaciones...</p>
                          )}
                          
                          <div className="overflow-x-auto">
                            {habitaciones?.length === 0 && (
                              <p className="text-center py-8 text-gray-500">
                                Este hotel todavía no tiene habitaciones registradas
                              </p>
                            )}
                            <table className="w-full text-sm text-left">

                              <thead className="bg-gray-100">
                                  <tr>
                                      <th className="p-3">Tipo</th>
                                      <th className="p-3">Acomodación</th>
                                      <th className="p-3">Cantidad</th>
                                      <th className="p-3 text-right"></th>
                                  </tr>
                              </thead>

                              <tbody>
                                {habitaciones?.map((habitacion) => (
                                  <tr key={habitacion.habitacion_id} className="border-b">

                                      <td className="p-3">
                                          <select
                                            name={`tipo_id_${habitacion.habitacion_id}`}
                                            value={habitacion.tipo_id ?? ""}
                                            onChange={(e) => {
                                                // const tipo_id = Number(e.target.value);
                                                handleAcomodacionChange(habitacion.habitacion_id, e);
                                                // setHabitaciones(prev =>
                                                //     prev.map(h =>
                                                //         h.habitacion_id === habitacion.habitacion_id
                                                //             ? {
                                                //                 ...h,
                                                //                 tipo_id,
                                                //                 acomodacion_id: 0
                                                //             }
                                                //             : h
                                                //     )
                                                // );
                                            }}
                                            className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">...</option>

                                            {tipos[0]?.map(tipo => (
                                                <option key={tipo.id} value={tipo.id}>
                                                    {tipo.nombre}
                                                </option>
                                            ))}
                                        </select>
                                      </td>

                                      <td className="p-3">
                                          <select
                                            name={`acomodacion_id_${habitacion.habitacion_id}`}
                                            value={habitacion.acomodacion_id ?? ""}
                                            onChange={(e) => {
                                                const acomodacion_id = Number(e.target.value);

                                                setHabitaciones(prev =>
                                                    prev.map(h =>
                                                        h.habitacion_id === habitacion.habitacion_id
                                                            ? { ...h, acomodacion_id }
                                                            : h
                                                    )
                                                );

                                            }}
                                            className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                            <option value="">...</option>

                                            {acomodaciones[habitacion.habitacion_id]?.map(acomodacion => (
                                                <option key={acomodacion.id} value={acomodacion.id}>
                                                    {acomodacion.nombre}
                                                </option>
                                            ))}
                                        </select>
                                      </td>

                                      <td className="p-3">
                                          {habitacion.cantidad}
                                      </td>

                                      <td className="p-3 text-right">
                                          <button
                                              onClick={() => alert(`Editar ${habitacion.cantidad}`)}
                                              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                                          >
                                              Guardar Cambios
                                          </button>
                                      </td>
                                  </tr>
                                ))}

                                {/* Fila para agregar habitaciones */}
                                <tr className="border-b">

                                  <td className="p-3">
                                      <select
                                        name="tipo_id"
                                        value={formHabitacion.tipo_id}
                                        onChange={handleChangeHabitacion}
                                        className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                                      >
                                        <option value="">...</option>
                                        {tipos[0]?.map(tipo => (
                                            <option key={tipo.id} value={tipo.id}>
                                                {tipo.nombre}
                                            </option>
                                        ))}
                                      </select>
                                  </td>

                                  <td className="p-3">
                                      <select
                                        name="acomodacion_id"
                                        value={formHabitacion.acomodacion_id}
                                        onChange={handleChangeHabitacion}
                                        className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                                      >
                                        <option value="">...</option>

                                        {acomodaciones[0]?.map(acomodacion => (
                                            <option key={acomodacion.id} value={acomodacion.id}>
                                                {acomodacion.nombre}
                                            </option>
                                        ))}
                                      </select>
                                  </td>

                                  <td className="p-3">
                                      <input
                                        name="cantidad"
                                        value={formHabitacion.cantidad}
                                        onChange={handleChangeHabitacion}
                                        placeholder="Registro nacional de Turismo"
                                        className="border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                      />
                                  </td>

                                  <td className="p-3 text-right">
                                      <button
                                          onClick={() => procesarHabitacion(0)}
                                          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                                      >
                                          + Agregar Habitaciones
                                      </button>
                                  </td>

                                </tr>

                              </tbody>

                            </table>
                          </div>
                                

                      </div>

                      {/* Pie */}

                      {capacidad?.show && (
                        <div role="alert" aria-live="assertive" className="flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-red-900">
                          <span className="font-bold">!</span>
                          <div className="text-sm">
                            <p className="font-semibold">Cantidad máxima</p>
                            <p>{capacidad.mensaje}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end p-5 border-t">
                          <button
                              onClick={onCloseModal}
                              className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                          >
                              Cerrar
                          </button>
                      </div>

                  </div>
                  
                </div>
                
              )}

          </div>

      </div>
  );
}