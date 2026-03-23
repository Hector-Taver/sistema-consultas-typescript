import { Specialty } from "./types/specialty";
import { Patient } from "./types/patient";
import { AppointmentStatus } from "./types/appointmentStatus";
import { Doctor } from "./interfaces/doctor";
import { Appointment } from "./interfaces/appointment";

// Specialties
const cardiology: Specialty = {
    id: 1,
    name: "Cardiology",
};

const orthopedic: Specialty = {
    id: 2,
    name: "Orthopedic",
    description: "Bones and joints treatment",
};

const pediatric: Specialty = {
    id: 3,
    name: "Pediatric",
};

// Doctors
const doctor1: Doctor = {
    id: 1,
    name: "Dr. Roberto Silva",
    crm: "CRM12345",
    specialty: cardiology,
    active: true,
};

const doctor2: Doctor = {
    id: 2,
    name: "Dra. Ana Paula Costa",
    crm: "CRM54321",
    specialty: orthopedic,
    active: true,
};

const doctor3: Doctor = {
    id: 3,
    name: "Dr. João Mendes",
    crm: "CRM98765",
    specialty: pediatric,
    active: true,
};

// Patients
const patient1: Patient = {
    id: 1,
    name: "Carlos Andrade",
    national_id: "123.456.789-00",
    email: "carlos@email.com",
};

const patient2: Patient = {
    id: 2,
    name: "Maria Silva",
    national_id: "987.654.321-00",
    email: "maria@email.com",
    phone: "(11) 98765-4321",
};

const patient3: Patient = {
    id: 3,
    name: "Pedro Santos",
    national_id: "456.789.123-00",
    email: "pedro@email.com",
};

const scheduleAppointment = (
    id: number,
    doctor: Doctor,
    patient: Patient,
    date: Date,
    fee: number
): Appointment => {
    return {
        id,
        doctor,
        patient,
        date,
        fee,
        status: "scheduled",
    };
}

const confirmAppoitment = (appointment: Appointment): Appointment => {
    return {
        ...appointment,
        status: "confirmed",
    };
}

const cancelAppointment = (appointment: Appointment): Appointment => {
    return {
        ...appointment,
        status: "cancelled",
    };
}

const showAppointment = (appointment: Appointment) => {
    const formattedFee = appointment.fee.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

    return `
    Consulta #${appointment.id}
    Médico: ${appointment.doctor}
    Paciente: ${appointment.patient.name}
    Especialidade: ${appointment.doctor.specialty}
    Data: ${appointment.date.toLocaleDateString("pt-BR")}
    Valor: ${formattedFee}
    Status: ${appointment.status}
    `;
}

const appointment1 = scheduleAppointment(
    1,
    doctor1,
    patient1,
    new Date(),
    350
);

const confirmedAppoitment = confirmAppoitment(appointment1);
console.log("=== Consulta Confirmada ===");
console.log(showAppointment(confirmedAppoitment));
