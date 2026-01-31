-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 31 Jan 2026 pada 18.08
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `krl_db`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `krl`
--

CREATE TABLE `krl` (
  `id` int(11) NOT NULL,
  `sf` enum('SF8','SF10','SF12') NOT NULL,
  `kode` varchar(50) NOT NULL,
  `no_rangkaian` varchar(100) DEFAULT NULL,
  `car1` varchar(100) DEFAULT NULL,
  `car2` varchar(100) DEFAULT NULL,
  `car3` varchar(100) DEFAULT NULL,
  `car4` varchar(100) DEFAULT NULL,
  `car5` varchar(100) DEFAULT NULL,
  `car6` varchar(100) DEFAULT NULL,
  `car7` varchar(100) DEFAULT NULL,
  `car8` varchar(100) DEFAULT NULL,
  `car9` varchar(100) DEFAULT NULL,
  `car10` varchar(100) DEFAULT NULL,
  `car11` varchar(100) DEFAULT NULL,
  `car12` varchar(100) DEFAULT NULL,
  `depo` varchar(50) DEFAULT NULL,
  `nama` varchar(255) DEFAULT NULL,
  `info` text DEFAULT NULL,
  `last_updated` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `krl`
--

INSERT INTO `krl` (`id`, `sf`, `kode`, `no_rangkaian`, `car1`, `car2`, `car3`, `car4`, `car5`, `car6`, `car7`, `car8`, `car9`, `car10`, `car11`, `car12`, `depo`, `nama`, `info`, `last_updated`) VALUES
(3, 'SF12', 'JR 205-8', 'SF 12', 'Tc205-8', 'M205-5046', 'M\'204-5046', 'T205-216	', 'T205-217', 'M205-5051', 'M205-5051', 'M205-5051', 'T205-151	', 'M205-5026', 'M\'204-5026', 'Tc\'204-8', 'BUD', 'TSGO', 'PEM (Mengganti Mesin Roller Tujuan Menjadi Display LED)', '2026-01-27 09:26:58'),
(4, 'SF8', '205JR5', 'SF 8', 'Tc205-5', 'M205-5034', 'M\'204-5034', 'T205-226', 'T205-227	', 'M205-5010', 'M\'204-5010', 'Tc\'204-5', '', '', '', '', 'BUD', 'TSGO', 'Masalah pada SIV\n', '2026-01-27 07:53:47'),
(6, 'SF10', '205JR55', 'SF10', 'Tc205-55', 'T205-109', 'M205-5022', 'T205-110', 'T205-213', 'M205-5062', 'M\'204-5062', 'T205-211	', 'M\'204-5022', 'Tc\'204-55', '', '', 'BOO', 'Normal', '', '2026-01-27 02:23:37'),
(7, 'SF8', '205JR10', 'SF 8', 'Tc205-10', 'M205-5009', 'M\'204-5009', 'T205-224', 'T205-225', 'M205-5061', 'M\'204-5061', 'Tc\'204-10', '', '', '', '', 'BOO', 'SO', '', '2026-01-27 06:34:41'),
(8, 'SF10', '205JR69', 'SF 10', 'Tc205-69', 'T205-129', 'M205-228', 'M\'204-228', 'M205-198', 'M\'204-198', 'M205-197	', 'M\'204-197', 'T\'204-109', 'Tc\'204-69', '', '', 'BUD', 'SO', '', '2026-01-27 06:41:54'),
(10, 'SF10', '205JR105', 'SF 10', 'Tc205-105', 'M205-5002', 'M\'204-5002', 'M205-5003', 'M\'204-5003', 'Tc\'204-104', 'Tc205-104', 'M205-5004', 'M\'204-5004', 'Tc\'204-105', '', '', 'BOO', 'TSGO', 'MASALAH PADA SIV', '2026-01-27 09:37:42'),
(11, 'SF10', '205JR67', 'SF 10', 'Tc205-67', 'M205-210', 'M\'204-210', 'M205-194', 'M\'204-194', 'T205-127', 'M205-193	', 'M\'204-193', 'T\'204-107', 'Tc\'204-67', '', '', 'BUD', 'Konservasi Sementara', '', '2026-01-27 09:45:32');

-- --------------------------------------------------------

--
-- Struktur dari tabel `reports`
--

CREATE TABLE `reports` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `krl_id` int(11) NOT NULL,
  `field_name` varchar(100) NOT NULL,
  `old_value` text DEFAULT NULL,
  `new_value` text DEFAULT NULL,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `reviewed_by` int(11) DEFAULT NULL,
  `reviewed_at` timestamp NULL DEFAULT NULL,
  `comments` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `reports`
--

INSERT INTO `reports` (`id`, `user_id`, `krl_id`, `field_name`, `old_value`, `new_value`, `status`, `created_at`, `reviewed_by`, `reviewed_at`, `comments`) VALUES
(4, 5, 4, 'depo', 'SK', 'DP', 'approved', '2026-01-24 21:45:02', 5, '2026-01-24 21:45:08', NULL),
(5, 5, 4, 'nama', 'TSO', 'TSGO', 'approved', '2026-01-24 21:45:27', 5, '2026-01-24 21:45:31', NULL),
(6, 5, 4, 'nama', 'TSGO', 'SO', 'approved', '2026-01-25 09:35:02', 5, '2026-01-25 09:35:07', NULL),
(7, 5, 4, 'nama', 'SO', 'TSGO', 'approved', '2026-01-25 09:35:46', 5, '2026-01-25 09:35:53', NULL),
(8, 5, 4, 'depo', 'DP', 'BUD', 'approved', '2026-01-25 10:22:50', 5, '2026-01-25 10:22:54', NULL),
(12, 5, 4, 'nama', 'TSGO', 'SO', 'approved', '2026-01-26 03:37:51', 5, '2026-01-26 03:38:01', NULL),
(13, 5, 4, 'nama', 'SO', 'TSGO', 'rejected', '2026-01-26 03:38:23', NULL, NULL, NULL),
(14, 5, 4, 'nama', 'SO', 'TSGO', 'approved', '2026-01-26 03:47:23', 5, '2026-01-26 04:03:11', NULL),
(15, 5, 4, 'nama', 'TSGO', 'TSGO', 'approved', '2026-01-26 04:33:38', 5, '2026-01-26 04:33:43', NULL),
(16, 5, 4, 'nama', 'TSGO', 'tsgo', 'approved', '2026-01-27 00:45:41', 5, '2026-01-27 00:46:20', NULL),
(17, 5, 4, 'info', 'Bubut Roda\n', 'Masalah Pada SIV', 'rejected', '2026-01-27 01:42:49', 5, '2026-01-27 01:42:58', NULL),
(18, 5, 4, 'info', 'Bubut Roda\n', 'Kirim Pasir Bungur', 'rejected', '2026-01-27 01:43:56', 5, '2026-01-27 01:44:00', NULL),
(20, 6, 6, 'depo', 'BOO', 'PAS', 'rejected', '2026-01-27 02:36:35', 5, '2026-01-27 02:36:50', NULL),
(21, 5, 7, 'nama', 'SO', 'TSO', 'approved', '2026-01-27 06:31:36', 5, '2026-01-27 06:32:36', NULL);

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `role`) VALUES
(1, 'admin1', '2b$10$w6Y0LQH52GwD0NXhkNoDSOIr/lcNlEA5bB16BfKFh8Pl3KbYbp3JG', 'admin'),
(3, 'tokyu', '$2b$10$W4.R0I0IsiKAzDirjierrOPzPCsB7j5o1BxOziSejnfcZ0whm8cD.', 'admin'),
(4, 'konji', '1234', 'admin'),
(5, 'tkk', '$2b$10$BG3r0f/8LdiZ37uV1YV6u.DPCAfaB0RLmXkoFIE0k9NiNNESRsy2e', 'admin'),
(6, 'acid', '$2b$10$XDYPl3BagHtXtPOYRGihgORHniNx0aOYJ4.RZ3W8hQ8Qn2WxATW6a', 'user'),
(7, 'ha*#123', '$2b$10$HurfIcKUvH90df8f3PJ/gOGsHI/2WQlgGPzUy25V9Xdyi3McRje2e', 'user'),
(8, 'Konyak', '$2b$10$B/6CnZ5XTnHEO4YKedLDYuACfPxvRx316sfE0g1crWNCyxdXUOUhW', 'user'),
(9, 'dastindgg', '$2b$10$DkWEqcFrFdAMZxDEQ28ypub7umv1n1E6Ipdt9P6V3gUQSGTV5rRDG', 'user'),
(10, 'yko', '$2b$10$klKlZtumKZpvZa726VQJluOgEzWvdwEuOvkcYL7rEPVJT45FMGMHi', 'user');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `krl`
--
ALTER TABLE `krl`
  ADD PRIMARY KEY (`id`);

--
-- Indeks untuk tabel `reports`
--
ALTER TABLE `reports`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `krl_id` (`krl_id`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `krl`
--
ALTER TABLE `krl`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT untuk tabel `reports`
--
ALTER TABLE `reports`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `reports`
--
ALTER TABLE `reports`
  ADD CONSTRAINT `reports_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reports_ibfk_2` FOREIGN KEY (`krl_id`) REFERENCES `krl` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
