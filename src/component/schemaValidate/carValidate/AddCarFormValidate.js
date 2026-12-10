import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import axiosInstance from '../../../utils/AxiosInstance';
import APIPath from '../../../api/APIPath';
import { SuccessAlert } from '../../../utils/handleAlert/SuccessAlert';
import { useTranslation } from 'react-i18next';


const addCarSchema = (t) => z.object({
    userId: z.string().optional(),
    frameNumber: z.string().min(2, t("min_length_2")),
    model: z.string().optional(),
    engineNumber: z.string().optional(),
    plateNumber: z.string().optional(),
    province: z.string().optional(),
    color: z.string().optional(),
});

export const useAddCarForm = ({ handleFetchCar, onClose }) => {
    const { t } = useTranslation("auth");
    const [users, setUsers] = useState([]);
    const [colors, setColors] = useState([]);
    const [search, setSearch] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);
    const { register, handleSubmit, formState: { errors }, reset, setValue, getValues } = useForm({ resolver: zodResolver(addCarSchema(t)), });

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axiosInstance.get(APIPath.SELECT_ALL_USER);
                setUsers(res?.data?.data || []);
            } catch (error) {
                console.error(error);
            }
        };
        fetchUsers();
    }, []);

    useEffect(() => {
        const fetchColors = async () => {
            try {
                const res = await axiosInstance.get(APIPath.SELECT_ALL_COLOR);
                setColors(res?.data?.data || []);
            } catch (error) {
                console.error(error);
            }
        };
        fetchColors();
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const onSubmit = async (data) => {
        try {
            const res = await axiosInstance.post(APIPath.CREATE_CAR, data);
            const message = res.data.message == "Car already exists" ? t("car_exist") : t("add_success");
            if (message == t("car_exist")) { SuccessAlert(message, 1500, "warning") }
            else {
                SuccessAlert(message)
                handleFetchCar();
                onClose();
                reset()
            }
        } catch (error) {
            SuccessAlert(t("add_failed"), 1500, "warning");
            console.error('Error adding car:', error);
        }
    };

    const handleBack = () => {
        reset();
        onClose();
    };


    return { register, handleSubmit, formState: { errors }, users, colors, onSubmit, handleBack, reset, search, setSearch, showDropdown, setShowDropdown, dropdownRef, setValue, getValues };
}