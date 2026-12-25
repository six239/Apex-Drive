cmake_minimum_required(VERSION 3.20)
project(ApexDriveCustomEngine VERSION 0.1.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_library(apex_engine_core
    src/vehicle_dynamics.cpp
)
target_include_directories(apex_engine_core PUBLIC include)

if(MSVC)
    target_compile_options(apex_engine_core PRIVATE /W4 /permissive-)
else()
    target_compile_options(apex_engine_core PRIVATE -Wall -Wextra -Wpedantic)
endif()

enable_testing()
add_executable(apex_core_tests tests/vehicle_dynamics_tests.cpp)
target_link_libraries(apex_core_tests PRIVATE apex_engine_core)
add_test(NAME apex_core_tests COMMAND apex_core_tests)
