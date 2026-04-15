import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faHouse, faDollarSign, faPlus  } from "@fortawesome/free-solid-svg-icons";


export default function Salary() {

    return (
        <div className="row">
            <div className="col-md-12">
                <div className="card">
                    {/* <div className="card-header bg-primary text-white">
                        <FontAwesomeIcon icon={faDollarSign} />
                        บันทึกเงินเดือน
                        <span className="">
                            <a className="btn btn-info"></a>
                        </span>
                        
                    </div> */}

                    <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
  
                        {/* ซ้าย */}
                        <div>
                            <FontAwesomeIcon icon={faDollarSign} className="me-2" />
                            บันทึกเงินเดือน
                        </div>

                        {/* ขวา */}
                        <a className="btn btn-warning">
                            <FontAwesomeIcon icon={faPlus} className="me-2" />
                            เพิ่ม
                        </a>

                        </div>
                    
                    <div className="card-body">
                    </div>
                </div>
            </div>

            
        </div>
    );
}